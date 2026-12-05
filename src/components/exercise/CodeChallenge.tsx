"use client";

import { ArrowCounterClockwise } from "@phosphor-icons/react";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { ConsolePanel } from "@/components/code/ConsolePanel";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Exercise } from "@/lib/exercise";
import { gradeDom, gradeJs, type TestResult } from "@/lib/grade";
import type { LogEntry } from "@/lib/runners/types";
import { ExerciseShell, useExerciseFeedback } from "./ExerciseShell";
import { TestResults } from "./TestResults";

const Editor = dynamic(() => import("@/components/code/Editor"), {
  ssr: false,
  loading: () => <Skeleton className="size-full rounded-none bg-code" />,
});

type ChallengeExercise = Extract<Exercise, { type: "code-challenge" }>;

export function CodeChallenge({
  exercise: e,
  linkTitle,
}: {
  exercise: ChallengeExercise;
  linkTitle?: boolean;
}) {
  const { scope, report } = useExerciseFeedback(e.id, e.xp);
  const [code, setCode] = useState(e.starter);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [running, setRunning] = useState(false);
  const failed = results?.some((r) => !r.passed) ?? false;

  const check = useCallback(async () => {
    setRunning(true);
    let r: TestResult[];
    if (e.runner === "js") {
      const graded = await gradeJs(code, e.tests);
      r = graded.results;
      setLogs(graded.logs);
    } else {
      r = await gradeDom(code, e.tests);
    }
    setResults(r);
    setRunning(false);
    report(r.every((t) => t.passed));
  }, [code, e, report]);

  return (
    <ExerciseShell {...e} scope={scope} showHint={failed} linkTitle={linkTitle}>
      <div className="flex flex-col gap-3">
        <div className="h-64 overflow-hidden rounded-media bg-code">
          <Editor
            lang={e.runner === "js" ? "js" : "html"}
            label={`Editor untuk ${e.title}`}
            value={code}
            onChange={(v) => {
              setCode(v);
              setResults(null);
            }}
            onRun={() => void check()}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => void check()} disabled={running}>
            {running ? "Mengecek…" : "Cek Jawaban"}
          </Button>
          <Button
            variant="soft"
            onClick={() => {
              setCode(e.starter);
              setResults(null);
              setLogs([]);
            }}
          >
            <ArrowCounterClockwise weight="bold" size={16} aria-hidden="true" />
            Reset kode
          </Button>
        </div>
        {results && <TestResults results={results} />}
        {logs.length > 0 && <ConsolePanel logs={logs} className="max-h-40" />}
      </div>
    </ExerciseShell>
  );
}
