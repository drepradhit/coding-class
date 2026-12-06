"use client";

import { ArrowCounterClockwise } from "@phosphor-icons/react";
import { useCallback, useRef, useState } from "react";
import { CodeEditor } from "@/components/code/CodeEditor";
import { ConsolePanel } from "@/components/code/ConsolePanel";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import type { Exercise } from "@/lib/exercise";
import { gradeDom, gradeJs, type TestResult } from "@/lib/grade";
import type { LogEntry } from "@/lib/runners/types";
import type { EditorView } from "@codemirror/view";
import { fillSlot } from "@/components/code/slots";
import { AnswerBank } from "./AnswerBank";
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
  const { scope, report, mood, misses } = useExerciseFeedback(e.id, e.xp, onResult);
  const [code, setCode] = useState(e.starter);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [running, setRunning] = useState(false);
  const failed = results?.some((r) => !r.passed) ?? false;
  const view = useRef<EditorView | null>(null);
  // A clicked chip goes in at the cursor, on its own line when the cursor line already has code.
  const [gen, setGen] = useState(0);
  const insert = (chip: string) => {
    const v = view.current;
    if (!v) return setCode((c) => `${c}\n${chip}`);
    if (fillSlot(v, chip)) return;
    const line = v.state.doc.lineAt(v.state.selection.main.head);
    const indent = /^\s*/.exec(line.text)![0];
    v.dispatch(v.state.replaceSelection(line.text.trim() ? `\n${indent}${chip}` : chip));
    v.focus();
  };
  // Clicking a placed chip again takes it out, leaving its line (and slot) empty.
  const remove = (chip: string) => {
    const v = view.current;
    if (!v) return setCode((c) => c.replace(chip, ""));
    const doc = v.state.doc;
    for (let n = 1; n <= doc.lines; n++) {
      const line = doc.line(n);
      const at = line.text.indexOf(chip);
      if (at < 0) continue;
      const rest = line.text.slice(0, at) + line.text.slice(at + chip.length);
      v.dispatch({ changes: { from: line.from, to: line.to, insert: rest.trim() ? rest : /^\s*/.exec(line.text)![0] } });
      return;
    }
  };

  const check = useCallback(async () => {
    setRunning(true);
    let r: TestResult[];
    if (e.runner === "js") {
      const graded = await gradeJs(code, e.tests, undefined, m.grade, m.run);
      r = graded.results;
      setLogs(graded.logs);
    } else {
      r = await gradeDom(code, e.tests, m.grade);
    }
    setResults(r);
    setRunning(false);
    report(r.every((t) => t.passed));
  }, [code, e, report, m]);

  return (
    <ExerciseShell {...e} scope={scope} mood={mood} misses={misses} showHint={failed} linkTitle={linkTitle}>
      <div className="flex flex-col gap-3">
        <div className="h-64 overflow-hidden rounded-card pixel bg-code-bg">
          <CodeEditor
            key={gen}
            slots={e.slots}
            slotLabel={m.exercise.slotHint}
            lang={e.runner === "js" ? "js" : "html"}
            label={m.exercise.editorFor(e.title)}
            value={code}
            onChange={(v) => {
              setCode(v);
              setResults(null);
            }}
            onRun={() => void check()}
            onView={(v) => (view.current = v)}
          />
        </div>
        {e.bank && (
          <AnswerBank
            chips={e.bank}
            used={(c, nth) => code.split(c).length - 1 > nth}
            help={m.exercise.bankHelpCode}
            onPick={(c, placed) => (placed ? remove(c) : insert(c))}
          />
        )}
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => void check()} disabled={running}>
            {running ? m.exercise.checking : m.exercise.check}
          </Button>
          <Button
            variant="soft"
            onClick={() => {
              setCode(e.starter);
              setGen((g) => g + 1); // remount so the answer slots come back
              setResults(null);
              setLogs([]);
            }}
          >
            <ArrowCounterClockwise weight="bold" size={16} aria-hidden="true" />
            {m.exercise.resetCode}
          </Button>
        </div>
        {results && <TestResults results={results} />}
        {logs.length > 0 && <ConsolePanel logs={logs} className="max-h-40" />}
      </div>
    </ExerciseShell>
  );
}
