"use client";

import { CheckCircle, XCircle } from "@phosphor-icons/react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Exercise } from "@/lib/exercise";
import { cn } from "@/lib/utils";
import { ExerciseShell, useExerciseFeedback } from "./ExerciseShell";

type QuizExercise = Extract<Exercise, { type: "quiz" }>;

export function Quiz({
  exercise: e,
  linkTitle,
}: {
  exercise: QuizExercise;
  linkTitle?: boolean;
}) {
  const { scope, report, mood } = useExerciseFeedback(e.id, e.xp);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState<number | null>(null);
  const wrong = checked !== null && !e.options[checked]!.correct;

  return (
    <ExerciseShell {...e} scope={scope} mood={mood} showHint={wrong} linkTitle={linkTitle}>
      <form
        className="flex flex-col gap-4"
        onSubmit={(ev) => {
          ev.preventDefault();
          if (picked === null) return;
          setChecked(picked);
          report(e.options[picked]!.correct);
        }}
      >
        <fieldset className="flex flex-col gap-2">
          <legend className="sr-only">{e.prompt}</legend>
          {e.options.map((o, i) => {
            const state =
              checked === i ? (o.correct ? "benar" : "salah") : null;
            return (
              <label
                key={i}
                className={cn(
                  "flex min-h-[52px] cursor-pointer items-center gap-3 rounded-card border-2 border-transparent bg-surface px-4 py-3 text-body has-focus-visible:shadow-[var(--ring-focus)]",
                  picked === i && !state && "border-teal-700",
                  state === "benar" && "bg-success-bg",
                  state === "salah" && "bg-error-bg",
                )}
              >
                <input
                  type="radio"
                  name={e.id}
                  value={i}
                  checked={picked === i}
                  onChange={() => {
                    setPicked(i);
                    setChecked(null);
                  }}
                  className="sr-only"
                />
                <span className="flex-1">
                  {o.text}
                  {state && (
                    <span className="mt-1 block text-small text-secondary">
                      {o.explain}
                    </span>
                  )}
                </span>
                {state === "benar" && (
                  <CheckCircle
                    weight="fill"
                    size={22}
                    color="var(--success)"
                    aria-label="Jawaban benar"
                  />
                )}
                {state === "salah" && (
                  <XCircle
                    weight="fill"
                    size={22}
                    color="var(--error)"
                    aria-label="Jawaban salah"
                  />
                )}
              </label>
            );
          })}
        </fieldset>
        <Button type="submit" className="self-start" disabled={picked === null}>
          Cek Jawaban
        </Button>
      </form>
    </ExerciseShell>
  );
}
