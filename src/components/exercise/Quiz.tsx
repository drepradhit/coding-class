"use client";

import { CheckCircle, XCircle } from "@phosphor-icons/react";
import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import type { Exercise } from "@/lib/exercise";
import { cn } from "@/lib/utils";
import { ExerciseShell, useExerciseFeedback } from "./ExerciseShell";
import { Rich } from "./Rich";

type QuizExercise = Extract<Exercise, { type: "quiz" }>;

export function Quiz({
  exercise: e,
  linkTitle,
  onResult,
}: {
  exercise: QuizExercise;
  linkTitle?: boolean;
  onResult?: (ok: boolean) => void;
}) {
  const m = useMessages();
  const { scope, report, mood, misses } = useExerciseFeedback(e.id, e.xp, onResult);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState<number | null>(null);
  const wrong = checked !== null && !e.options[checked]!.correct;

  return (
    <ExerciseShell {...e} explain={e.options.find((o) => o.correct)!.explain} scope={scope} mood={mood} misses={misses} showHint={wrong} linkTitle={linkTitle}>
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
          <legend className="sr-only">{e.prompt.replaceAll("`", "")}</legend>
          {e.options.map((o, i) => {
            const state =
              checked === i ? (o.correct ? "benar" : "salah") : null;
            return (
              <label
                key={i}
                className={cn(
                  "pixel group flex min-h-[52px] cursor-pointer items-center gap-3 bg-surface px-3 py-3 text-body transition-colors hover:bg-surface-muted has-focus-visible:outline-3 has-focus-visible:outline-offset-5 has-focus-visible:outline-sky-500",
                  picked === i && !state && "bg-teal-50",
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
                {/* RPG choice menu: the cursor marks the picked answer, and shows on hover. */}
                <span aria-hidden="true" className={cn("w-3 font-pixel text-ink", picked !== i && "opacity-0 group-hover:opacity-100")}>
                  ▶
                </span>
                <span aria-hidden="true" className="pixel grid size-7 shrink-0 place-items-center bg-surface-muted font-pixel text-body-lg">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">
                  <Rich text={o.text} />
                  {state && (
                    <span className="mt-1 block text-small text-secondary">
                      <Rich text={o.explain} />
                    </span>
                  )}
                </span>
                {state === "benar" && (
                  <CheckCircle
                    weight="fill"
                    size={22}
                    color="var(--success)"
                    aria-label={m.exercise.rightAnswer}
                  />
                )}
                {state === "salah" && (
                  <XCircle
                    weight="fill"
                    size={22}
                    color="var(--error)"
                    aria-label={m.exercise.wrongAnswer}
                  />
                )}
              </label>
            );
          })}
        </fieldset>
        <Button type="submit" className="self-start" disabled={picked === null}>
          {m.exercise.check}
        </Button>
      </form>
    </ExerciseShell>
  );
}
