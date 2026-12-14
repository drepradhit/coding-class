"use client";

import { ArrowCounterClockwise } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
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
  const { scope, report, mood, misses } = useExerciseFeedback(
    e.id,
    e.xp,
    onResult,
  );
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
    if (!v) return edit(`${code}\n${chip}`);
    if (fillSlot(v, chip)) return;
    const line = v.state.doc.lineAt(v.state.selection.main.head);
    const indent = /^\s*/.exec(line.text)![0];
    v.dispatch(
      v.state.replaceSelection(line.text.trim() ? `\n${indent}${chip}` : chip),
    );
    v.focus();
  };
  // Clicking a placed chip again takes it out, leaving its line (and slot) empty.
  const remove = (chip: string) => {
    const v = view.current;
    if (!v) return edit(code.replace(chip, ""));
    const doc = v.state.doc;
    for (let n = 1; n <= doc.lines; n++) {
      const line = doc.line(n);
      const at = line.text.indexOf(chip);
      if (at < 0) continue;
      const rest = line.text.slice(0, at) + line.text.slice(at + chip.length);
      v.dispatch({
        changes: {
          from: line.from,
          to: line.to,
          insert: rest.trim() ? rest : /^\s*/.exec(line.text)![0],
        },
      });
      return;
    }
  };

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
    setResults(null);
  }
  async function check() {
    if (!code.trim() || running) return;
    const token = ++generation.current;
    setRunning(true);
    setError(false);
    setLogs([]);
    setResults(null);
    try {
      const graded =
        e.runner === "js"
          ? await gradeJs(code, e.tests, undefined, m.grade, m.run)
          : { results: await gradeDom(code, e.tests, m.grade), logs: [] };
      if (generation.current !== token) return;
      const { results: r, logs } = graded;
      if (r.length !== e.tests.length)
        throw new Error("Incomplete grader response");
      setLogs(logs);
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
      exercise={e}
      boss={!!onResult}
      attempt={code}
      feedback={results
        ?.filter((r) => !r.passed)
        .map((r) => r.name)
        .join(", ")}
      scope={scope}
      mood={results ? mood : null}
      misses={misses}
      showHint={failed}
      linkTitle={linkTitle}
    >
      <div className="flex flex-col gap-3">
        <div className="h-64 overflow-hidden rounded-card bg-code-bg pixel">
          <CodeEditor
            key={gen}
            slots={e.slots}
            slotLabel={m.exercise.slotHint}
            lang={e.runner === "js" ? "js" : "html"}
            label={m.exercise.editorFor(e.title)}
            value={code}
            onChange={edit}
            onRun={() => void check()}
            onView={(v) => (view.current = v)}
          />
        </div>
        {e.bank && (
          <details>
            <summary className="cursor-pointer font-bold">
              {m.exercise.bank}
            </summary>
            <AnswerBank
              chips={e.bank}
              used={(c, nth) => code.split(c).length - 1 > nth}
              help={m.exercise.bankHelpCode}
              onPick={(c, placed) => (placed ? remove(c) : insert(c))}
            />
          </details>
        )}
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
              setGen((g) => g + 1); // remount so the answer slots come back
              setResults(null);
              setLogs([]);
            }}
          >
            <ArrowCounterClockwise weight="bold" size={16} aria-hidden="true" />
            {m.exercise.resetCode}
          </Button>
        </div>
        {error && <p role="alert">{m.exercise.gradingError}</p>}
        {results && <TestResults results={results} />}
        {logs.length > 0 && <ConsolePanel logs={logs} className="max-h-40" />}
      </div>
    </ExerciseShell>
  );
}
