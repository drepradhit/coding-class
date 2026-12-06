"use client";

import { CheckCircle, Lightbulb } from "@phosphor-icons/react";
import { useAnimate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useCallback, useState, type ReactNode, type RefObject } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Pill } from "@/components/ui/Pill";
import { useToast } from "@/components/ui/Toast";
import { useProgress } from "@/lib/progress/store";
import { trackMeta } from "@/lib/tracks";
import { confetti, SHAKE } from "./feedback";
import { Rich } from "./Rich";

/** Records the attempt and plays the feedback: confetti + XP toast, or a shake. */
export function useExerciseFeedback(id: string, xp: number) {
  const [scope, animate] = useAnimate<HTMLElement>();
  const [mood, setMood] = useState<BuddyAction>("idle");
  const reduce = useReducedMotion();
  const { show } = useToast();
  const m = useMessages();
  const report = useCallback(
    (ok: boolean) => {
      const gained = useProgress.getState().recordExercise(id, ok, xp);
      setMood(ok ? "happy" : "sad");
      if (ok) {
        void confetti();
        show(
          gained > 0 ? m.exercise.correctXp(gained) : m.exercise.correct,
          <CheckCircle weight="fill" aria-hidden="true" />,
        );
      } else if (!reduce && scope.current) {
        void animate(scope.current, SHAKE, { duration: 0.4 });
      }
    },
    [id, xp, show, reduce, animate, scope, m],
  );
  return { scope, report, mood };
}

type ShellProps = {
  id: string;
  track: string;
  type: "quiz" | "fill-blank" | "code-challenge";
  title: string;
  prompt: string;
  hint: string;
  showHint: boolean;
  scope: RefObject<HTMLElement | null>;
  mood: BuddyAction;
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
  mood,
  linkTitle,
  children,
}: ShellProps) {
  const m = useMessages();
  const meta = trackMeta(track);
  const passed = useProgress((s) => s.exercises[id]?.status === "passed");
  // Inside lessons (linkTitle) exercises sit under "## Latihan"; on their own page directly under the h1.
  const Heading = linkTitle ? "h3" : "h2";

  return (
    <section
      ref={scope}
      aria-labelledby={`ex-${id}`}
      className="pixel my-8 grid gap-x-6 gap-y-4 p-5 sm:grid-cols-[104px_minmax(0,1fr)] sm:p-6"
      style={{ backgroundColor: `var(--${meta.tone}-50)` }}
    >
      {/* The buddy sits in its own column of the card and reacts to your answer. */}
      <div className="pixel hidden aspect-square items-end justify-center self-start bg-page pb-1 sm:row-span-4 sm:flex">
        <Buddy action={mood} interactive className="h-[82%]" />
      </div>
      <header className="flex flex-wrap items-center gap-2">
        <Pill tone="white">{m.exercise.quest} · {m.exercise.types[type]}</Pill>
        <span className="pixel ml-auto flex size-14 items-end justify-center bg-page sm:hidden">
          <Buddy action={mood} className="h-12" />
        </span>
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
            {m.exercise.passed}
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
        <p className="text-body"><Rich text={prompt} /></p>
      </div>
      {children}
      {showHint && (
        <p
          role="status"
          className="pixel flex gap-2 bg-surface p-4 text-small"
        >
          <Lightbulb
            weight="fill"
            size={18}
            color="var(--warning)"
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />
          <span>
            <strong>{m.exercise.hint}</strong>
            <Rich text={hint} />
          </span>
        </p>
      )}
    </section>
  );
}
