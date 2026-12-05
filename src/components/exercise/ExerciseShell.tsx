"use client";

import { CheckCircle, Lightbulb } from "@phosphor-icons/react";
import { useAnimate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useCallback, type ReactNode, type RefObject } from "react";
import { Pill } from "@/components/ui/Pill";
import { useToast } from "@/components/ui/Toast";
import { useProgress } from "@/lib/progress/store";
import { trackMeta } from "@/lib/tracks";
import { confetti, SHAKE } from "./feedback";

const TYPE_LABEL = {
  quiz: "Kuis",
  "fill-blank": "Isi bagian kosong",
  "code-challenge": "Tantangan kode",
};

/** Records the attempt and plays the feedback: confetti + XP toast, or a shake. */
export function useExerciseFeedback(id: string, xp: number) {
  const [scope, animate] = useAnimate<HTMLElement>();
  const reduce = useReducedMotion();
  const { show } = useToast();
  const report = useCallback(
    (ok: boolean) => {
      const gained = useProgress.getState().recordExercise(id, ok, xp);
      if (ok) {
        void confetti();
        show(
          gained > 0 ? `Benar! +${gained} XP` : "Benar!",
          <CheckCircle weight="fill" aria-hidden="true" />,
        );
      } else if (!reduce && scope.current) {
        void animate(scope.current, SHAKE, { duration: 0.4 });
      }
    },
    [id, xp, show, reduce, animate, scope],
  );
  return { scope, report };
}

type ShellProps = {
  id: string;
  track: string;
  type: keyof typeof TYPE_LABEL;
  title: string;
  prompt: string;
  hint: string;
  showHint: boolean;
  scope: RefObject<HTMLElement | null>;
  linkTitle?: boolean;
  children: ReactNode;
};

export function ExerciseShell({
  id,
  track,
  type,
  title,
  prompt,
  hint,
  showHint,
  scope,
  linkTitle,
  children,
}: ShellProps) {
  const meta = trackMeta(track);
  const passed = useProgress((s) => s.exercises[id]?.status === "passed");
  // Inside lessons (linkTitle) exercises sit under "## Latihan"; on their own page directly under the h1.
  const Heading = linkTitle ? "h3" : "h2";

  return (
    <section
      ref={scope}
      aria-labelledby={`ex-${id}`}
      className="my-6 flex flex-col gap-4 rounded-card p-6"
      style={{ backgroundColor: `var(--${meta.pastel})` }}
    >
      <header className="flex flex-wrap items-center gap-2">
        <Pill tone="white">{TYPE_LABEL[type]}</Pill>
        {passed && (
          <Pill
            tone="white"
            icon={
              <CheckCircle
                weight="fill"
                color="var(--success)"
                aria-hidden="true"
              />
            }
          >
            Sudah lulus
          </Pill>
        )}
      </header>
      <div className="flex flex-col gap-1">
        <Heading id={`ex-${id}`} className="text-title">
          {linkTitle ? (
            <Link
              href={`/latihan/${id}`}
              className="rounded-pill hover:underline"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
        <p className="text-body">{prompt}</p>
      </div>
      {children}
      {showHint && (
        <p
          role="status"
          className="flex gap-2 rounded-media bg-surface p-4 text-small"
        >
          <Lightbulb
            weight="fill"
            size={18}
            color="var(--warning)"
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />
          <span>
            <strong>Petunjuk: </strong>
            {hint}
          </span>
        </p>
      )}
    </section>
  );
}
