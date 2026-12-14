"use client";

import { animate, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { useMessages, useLocale } from "@/components/i18n/I18nProvider";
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
  const en = useLocale() === "en";
  const { scope, report, mood, misses } = useExerciseFeedback(
    e.id,
    e.xp,
    onResult,
  );
  const segments = parseBlanks(e.code);
  const [values, setValues] = useState<string[]>(() => e.answers.map(() => ""));
  // Per-blank verdict; null = not checked yet or edited since the last check.
  const [result, setResult] = useState<(boolean | null)[] | null>(null);
  const wrong = result?.some((r) => r === false) ?? false;
  const checked = result !== null && !result.includes(null);
  const unmark = (i: number) =>
    setResult((r) => r && r.map((x, j) => (j === i ? null : x)));
  const reduce = useReducedMotion();
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  // Last blank the learner touched; a clicked chip goes there if it is still empty.
  const focused = useRef(0);
  const place = (i: number, chip: string) => {
    unmark(i);
    setValues((v) => v.map((x, j) => (j === i ? chip : x)));
    const el = inputs.current[i];
    if (el && !reduce)
      void animate(
        el,
        { scale: [1.35, 1] },
        { type: "spring", stiffness: 600, damping: 15 },
      );
  };
  const pick = (chip: string) => {
    const empty = values.findIndex((v) => !v);
    place(
      !values[focused.current] || empty < 0 ? focused.current : empty,
      chip,
    );
  };

  return (
    <ExerciseShell
      {...e}
      exercise={e}
      boss={!!onResult}
      attempt={values.join(" ")}
      feedback={wrong ? e.hint : ""}
      scope={scope}
      mood={checked ? mood : null}
      misses={misses}
      showHint={wrong}
      linkTitle={linkTitle}
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(ev) => {
          ev.preventDefault();
          const r = e.answers.map((a, i) =>
            checkBlank(values[i] ?? "", a, e.id),
          );
          setResult(r);
          report(r.every(Boolean));
        }}
      >
        <pre className="overflow-x-auto rounded-card bg-code-bg p-5 font-mono text-code leading-loose text-on-dark pixel">
          <code>
            {segments.map((s, i) =>
              "text" in s ? (
                <span key={i}>{s.text}</span>
              ) : (
                <span key={i} className="relative inline-block">
                  <input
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
                    aria-invalid={result?.[s.blank] === false || undefined}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    value={values[s.blank] ?? ""}
                    onChange={(ev) => {
                      unmark(s.blank);
                      setValues((v) =>
                        v.map((x, j) => (j === s.blank ? ev.target.value : x)),
                      );
                    }}
                    style={{
                      width: `${Math.max(...e.answers[s.blank]!.map((a) => a.length), 3) + 2}ch`,
                    }}
                    className={cn(
                      "mx-0.5 h-7 rounded-pill bg-surface-sunken px-2 text-center font-mono text-[14px] text-primary focus-visible:shadow-[0_0_0_2px_var(--coral-500)]",
                      result?.[s.blank] === true &&
                        "bg-success-bg text-success shadow-[0_0_0_2px_var(--success)]",
                      result?.[s.blank] === false &&
                        "bg-error-bg text-error shadow-[0_0_0_2px_var(--error)]",
                    )}
                  />
                  {typeof result?.[s.blank] === "boolean" && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-2 -right-1 grid size-4 place-items-center rounded-full font-sans text-[10px] leading-none font-bold text-white motion-safe:animate-[pop-in_.25s_ease-out]",
                        result[s.blank] ? "bg-success" : "bg-error",
                      )}
                    >
                      {result[s.blank] ? "✓" : "✕"}
                    </span>
                  )}
                </span>
              ),
            )}
          </code>
        </pre>
        {e.bank && (
          <details>
            <summary className="cursor-pointer font-bold">
              {m.exercise.bank}
            </summary>
            <AnswerBank
              chips={e.bank}
              used={(c, nth) => values.filter((v) => v === c).length > nth}
              help={m.exercise.bankHelp}
              onPick={(c, placed) =>
                placed ? place(values.lastIndexOf(c), "") : pick(c)
              }
            />
          </details>
        )}
        {checked && (
          <p role="status" className="text-small font-semibold">
            {wrong
              ? m.exercise.blanksWrong(
                  result.filter((r) => !r).length,
                  result.filter(Boolean).length,
                )
              : m.exercise.blanksRight}
          </p>
        )}
        {wrong &&
          result?.map((ok, i) => {
            if (ok !== false) return null;
            const actual = values[i]!.trim(),
              answers = e.answers[i]!;
            const msg = !actual
              ? en
                ? "Enter a value before checking."
                : "Isi kotak sebelum memeriksa."
              : answers.some((x) => x.toLowerCase() === actual.toLowerCase())
                ? en
                  ? "Check uppercase and lowercase letters. Spelling changes the identifier."
                  : "Periksa huruf besar dan kecil. Kapitalisasi mengubah nama dalam kode."
                : answers.some(
                      (x) =>
                        x.replace(/["']/g, "") === actual.replace(/["']/g, ""),
                    )
                  ? en
                    ? "Check the quotation marks. A string and a name are different values."
                    : "Periksa tanda kutip. Teks dan nama variabel berbeda."
                  : (en
                      ? "Check the surrounding code on line "
                      : "Periksa bagian sebelum dan sesudah kotak di baris ") +
                    e.code.split("[[" + i + "]]")[0]!.split("\n").length +
                    ".";
            return (
              <p role="status" key={i} className="text-small">
                <strong>{m.exercise.blank(i + 1)}</strong> · {msg}
              </p>
            );
          })}
        <Button type="submit" className="self-start">
          {m.exercise.check}
        </Button>
      </form>
    </ExerciseShell>
  );
}
