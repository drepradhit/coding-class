"use client";

import { CheckCircle, XCircle } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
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
  const { scope, report, mood, misses } = useExerciseFeedback(
    e.id,
    e.xp,
    onResult,
  );
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState<number | null>(null);
  const wrong = checked !== null && !e.options[checked]!.correct;
  // Shuffle option order (deterministic per question id, so SSR and hydration agree) so the
  // correct answer isn't always the first one. Indices still point at the original options.
  const order = useMemo(
    () => shuffledOrder(e.options.length, e.id),
    [e.options.length, e.id],
  );

  return (
    <ExerciseShell
      {...e}
      exercise={e}
      boss={!!onResult}
      attempt={picked === null ? "" : e.options[picked]!.text}
      feedback={checked === null ? "" : e.options[checked]!.explain}
      explain={e.options.find((o) => o.correct)!.explain}
      scope={scope}
      mood={checked !== null ? mood : null}
      misses={misses}
      showHint={wrong}
      linkTitle={linkTitle}
    >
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
          {order.map((i, pos) => {
            const o = e.options[i]!;
            const state =
              checked === i ? (o.correct ? "benar" : "salah") : null;
            return (
              <label
                key={i}
                className={cn(
                  "group flex min-h-[52px] cursor-pointer items-center gap-3 bg-surface px-3 py-3 text-body pixel transition-colors hover:bg-surface-muted has-focus-visible:outline-3 has-focus-visible:outline-offset-5 has-focus-visible:outline-sky-500",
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
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-3 font-pixel text-ink",
                    picked !== i && "opacity-0 group-hover:opacity-100",
                  )}
                >
                  ▶
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center bg-surface-muted font-pixel text-body-lg pixel"
                >
                  {String.fromCharCode(65 + pos)}
                </span>
                <span className="flex-1 font-semibold">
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

/** A stable shuffle of [0..n): seeded by the question id (FNV-1a hash + mulberry32), so every
 * render and the server HTML agree, but each question orders its options differently. */
function shuffledOrder(n: number, seed: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rand = () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
