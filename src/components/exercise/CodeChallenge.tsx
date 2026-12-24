"use client";

import { ArrowCounterClockwise } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { CodeEditor } from "@/components/code/CodeEditor";
import { ConsolePanel } from "@/components/code/ConsolePanel";
import { SqlOutput } from "@/components/code/SqlOutput";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import type { Exercise } from "@/lib/exercise";
import { gradeDom, gradeJs, gradePython, gradeReact, gradeSql, type TestResult } from "@/lib/grade";
import type { SqlResult } from "@/lib/runners/sql";
import type { LogEntry } from "@/lib/runners/types";
import { ExerciseShell, useExerciseFeedback } from "./ExerciseShell";
import { TestResults } from "./TestResults";

type ChallengeExercise = Extract<Exercise, { type: "code-challenge" }>;

export function CodeChallenge({
  exercise: e,
  linkTitle,
  onResult,
}: {
  exercise: ChallengeExercise;
  linkTitle?: boolean;
  onResult?: (ok: boolean) => void;
}) {
  const m = useMessages();
  const { scope, report, mood, misses } = useExerciseFeedback(
    e.id,
    e.xp,
    onResult,
  );
  const [code, setCode] = useState(e.starter);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [table, setTable] = useState<SqlResult | null>(null);
  const [running, setRunning] = useState(false);
  const failed = results?.some((r) => !r.passed) ?? false;
  const [gen, setGen] = useState(0);
  const generation = useRef(0);
  const [error, setError] = useState(false);
  useEffect(
    () => () => {
      generation.current++;
    },
    [e.id],
  );
  function edit(value: string) {
    generation.current++;
    setCode(value);
    setError(false);
    setRunning(false);
    setLogs([]);
    setTable(null);
    setResults(null);
  }
  async function check() {
    if (!code.trim() || running) return;
    const token = ++generation.current;
    setRunning(true);
    setError(false);
    setLogs(e.runner === "python" ? [{ level: "info", text: m.run.loadingPython }] : []);
    setTable(null);
    setResults(null);
    try {
      const sql = e.runner === "sql" ? await gradeSql(code, e, m.grade, m.run) : null;
      const graded = sql
        ? { results: sql.results, logs: [] }
        : e.runner === "js"
          ? await gradeJs(code, e.tests, undefined, m.grade, m.run)
          : e.runner === "python"
            ? await gradePython(code, e.tests, m.grade, m.run, e.input)
            : e.runner === "react"
              ? { results: await gradeReact(code, e.tests, m.grade, m.react), logs: [] }
            : e.runner === "html"
              ? { results: await gradeDom(code, e.tests, m.grade), logs: [] }
              : { results: [], logs: [] };
      if (generation.current !== token) return;
      const { results: r, logs } = graded;
      if (r.length !== e.tests.length)
        throw new Error("Incomplete grader response");
      setLogs(logs);
      setTable(sql && sql.result);
      setResults(r);
      report(r.every((t) => t.passed));
    } catch {
      if (generation.current === token) setError(true);
    } finally {
      if (generation.current === token) setRunning(false);
    }
  }

  return (
    <ExerciseShell
      {...e}
      scope={scope}
      mood={results ? mood : null}
      misses={misses}
      showHint={failed}
      linkTitle={linkTitle}
    >
      <div className="flex flex-col gap-3">
        <div className="overflow-hidden rounded-card bg-code-bg pixel" style={{ height: `${Math.min(Math.max(e.starter.split("\n").length + 3, 10), 24) * 1.45}rem` }}>
          <CodeEditor
            key={gen}
            lang={e.runner === "python" ? "py" : e.runner === "react" ? "jsx" : e.runner}
            label={m.exercise.editorFor(e.title)}
            value={code}
            onChange={edit}
            onRun={() => void check()}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => void check()}
            disabled={running || !code.trim()}
          >
            {running ? m.exercise.checking : m.exercise.check}
          </Button>
          <Button
            variant="soft"
            onClick={() => {
              edit(e.starter);
              setGen((g) => g + 1);
            }}
          >
            <ArrowCounterClockwise weight="bold" size={16} aria-hidden="true" />
            {m.exercise.resetCode}
          </Button>
        </div>
        {error && <p role="alert">{m.exercise.gradingError}</p>}
        {results && <TestResults results={results} />}
        {e.runner === "sql" && <SqlOutput result={table} loading={running} className="max-h-80" />}
        {logs.length > 0 && <ConsolePanel logs={logs} className="max-h-40" />}
      </div>
    </ExerciseShell>
  );
}
