"use client";

import { animate, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import type { Exercise } from "@/lib/exercise";
import { checkBlank, parseBlanks } from "@/lib/fill-blank";
import { cn } from "@/lib/utils";
import { AnswerBank } from "./AnswerBank";
import { ExerciseShell, useExerciseFeedback } from "./ExerciseShell";

type FillBlankExercise = Extract<Exercise, { type: "fill-blank" }>;

export function FillBlank({
  exercise: e,
  linkTitle,
  onResult,
}: {
  exercise: FillBlankExercise;
  linkTitle?: boolean;
  onResult?: (ok: boolean) => void;
}) {
  const m = useMessages();
  const { scope, report, mood, misses } = useExerciseFeedback(e.id, e.xp, onResult);
  const segments = parseBlanks(e.code);
  const [values, setValues] = useState<string[]>(() => e.answers.map(() => ""));
  const [result, setResult] = useState<boolean[] | null>(null);
  const wrong = result?.some((r) => !r) ?? false;
  const reduce = useReducedMotion();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  // Last blank the learner touched; a clicked chip goes there if it is still empty.
  const focused = useRef(0);
  const place = (i: number, chip: string) => {
    setResult(null);
    setValues((v) => v.map((x, j) => (j === i ? chip : x)));
    const el = inputs.current[i];
    if (el && !reduce) void animate(el, { scale: [1.35, 1] }, { type: "spring", stiffness: 600, damping: 15 });
  };
  const pick = (chip: string) => {
    const empty = values.findIndex((v) => !v);
    place(!values[focused.current] || empty < 0 ? focused.current : empty, chip);
  };

  return (
    <ExerciseShell {...e} scope={scope} mood={mood} misses={misses} showHint={wrong} linkTitle={linkTitle}>
      <form
        className="flex flex-col gap-4"
        onSubmit={(ev) => {
          ev.preventDefault();
          const r = e.answers.map((a, i) => checkBlank(values[i] ?? "", a));
          setResult(r);
          report(r.every(Boolean));
        }}
      >
        <pre className="overflow-x-auto rounded-card pixel bg-code-bg p-5 font-mono leading-loose text-code text-on-dark">
          <code>
            {segments.map((s, i) =>
              "text" in s ? (
                <span key={i}>{s.text}</span>
              ) : (
                <input
                  key={i}
                  ref={(el) => {
                    inputs.current[s.blank] = el;
                  }}
                  onFocus={() => (focused.current = s.blank)}
                  onDragOver={(ev) => ev.preventDefault()}
                  onDrop={(ev) => {
                    ev.preventDefault();
                    place(s.blank, ev.dataTransfer.getData("text/plain"));
                  }}
                  aria-label={m.exercise.blank(s.blank + 1)}
                  aria-invalid={result ? !result[s.blank] : undefined}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  value={values[s.blank] ?? ""}
                  onChange={(ev) => {
                    setResult(null);
                    setValues((v) =>
                      v.map((x, j) => (j === s.blank ? ev.target.value : x)),
                    );
                  }}
                  style={{
                    width: `${Math.max(...e.answers[s.blank]!.map((a) => a.length), 3) + 2}ch`,
                  }}
                  className={cn(
                    "mx-0.5 h-7 rounded-pill bg-surface-sunken px-2 text-center font-mono text-[14px] text-primary focus-visible:shadow-[0_0_0_2px_var(--coral-500)]",
                    result &&
                      (result[s.blank] ? "bg-success-bg" : "bg-error-bg"),
                  )}
                />
              ),
            )}
          </code>
        </pre>
        {e.bank && (
          <AnswerBank
            chips={e.bank}
            used={(c, nth) => values.filter((v) => v === c).length > nth}
            help={m.exercise.bankHelp}
            onPick={(c, placed) => (placed ? place(values.lastIndexOf(c), "") : pick(c))}
          />
        )}
        {result && (
          <p role="status" className="text-small font-semibold">
            {wrong
              ? m.exercise.blanksWrong(result.filter((r) => !r).length)
              : m.exercise.blanksRight}
          </p>
        )}
        <Button type="submit" className="self-start">
          {m.exercise.check}
        </Button>
      </form>
    </ExerciseShell>
  );
}
