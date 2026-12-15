"use client";

import { ArrowRight, CheckCircle, Lightbulb, type Icon } from "@phosphor-icons/react";
import { motion, useAnimate, useReducedMotion, type TargetAndTransition } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Pill } from "@/components/ui/Pill";
import { useToast } from "@/components/ui/Toast";
import { useTypewriter } from "@/components/ui/useTypewriter";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { playSound } from "@/lib/sound";
import type { Exercise } from "@/lib/exercise";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";
import { confetti, SHAKE } from "./feedback";
import { Guidance, Remedial } from "./Guidance";
import { Rich } from "./Rich";

/** Sibling exercise ids, so a solved question can offer "jump to another random one".
 * Only the standalone /latihan page provides this; lessons and the boss fight leave it empty. */
export const SiblingsContext = createContext<string[]>([]);

/** Records the attempt and plays the feedback: confetti + XP toast, or a shake and then the hint. */
export function useExerciseFeedback(id: string, xp: number, onResult?: (ok: boolean) => void) {
  const [scope, animate] = useAnimate<HTMLElement>();
  // null = the question's own resting pose.
  const [mood, setMood] = useState<BuddyAction | null>(null);
  // Bumped on every wrong answer so the hint animation replays.
  const [misses, setMisses] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const reduce = useReducedMotion();
  const { show } = useToast();
  const m = useMessages();
  const report = useCallback(
    (ok: boolean) => {
      const gained = useProgress.getState().recordExercise(id, ok, xp);
      clearTimeout(timer.current);
      onResult?.(ok);
      if (ok) {
        setMood("happy");
        void confetti();
        playSound("correct");
        show(
          gained > 0 ? m.exercise.correctXp(gained) : m.exercise.correct,
          <CheckCircle weight="fill" aria-hidden="true" />,
        );
        return;
      }
      // Sad for a moment, then point at the hint.
      setMood("sad");
      playSound("wrong");
      setMisses((n) => n + 1);
      timer.current = setTimeout(() => setMood("ready"), 650);
      if (!reduce && scope.current) void animate(scope.current, SHAKE, { duration: 0.4 });
    },
    [id, xp, onResult, show, reduce, animate, scope, m],
  );
  return { scope, report, mood, misses };
}

type ShellProps = {
  exercise?: Exercise;attempt?:string;feedback?:string;boss?:boolean;
  id: string;
  track: string;
  type: Exercise["type"];
  title: string;
  prompt: string;
  hint: string;
  /** Why the answer is right; falls back to the hint. */
  explain?: string;
  showHint: boolean;
  scope: RefObject<HTMLElement | null>;
  mood: BuddyAction | null;
  misses: number;
  linkTitle?: boolean;
  children: ReactNode;
};

const TONES = ["teal", "coral", "sun", "sky"] as const;
const SPRING = { type: "spring", stiffness: 420, damping: 22 } as const;
// Per question: resting pose and how the character enters, so question 1, 2, 3 each feel different.
const LOOKS: { pose: BuddyAction; from: TargetAndTransition }[] = [
  { pose: "idle", from: { y: -48, opacity: 0 } },
  { pose: "think", from: { x: -40, rotate: -12, opacity: 0 } },
  { pose: "ready", from: { scale: 0.2, rotate: 20, opacity: 0 } },
  { pose: "carry", from: { y: 40, opacity: 0 } },
];

/** The question's look from its number (…-01, …-02): box color starts at the course color, then rotates. */
export function questionLook(id: string, tone: string) {
  const n = Math.max(0, Number(id.slice(-2)) - 1 || 0);
  const start = Math.max(0, TONES.indexOf(tone as (typeof TONES)[number]));
  return { tone: TONES[(start + n) % TONES.length]!, ...LOOKS[n % LOOKS.length]! };
}

export function ExerciseShell({
  exercise,attempt="",feedback="",boss=false,
  id,
  track,
  type,
  title,
  prompt,
  hint,
  explain,
  showHint,
  scope,
  mood,
  misses,
  linkTitle,
  children,
}: ShellProps) {
  const m = useMessages();
  const prefersReducedMotion = useReducedMotion();
  const reduce = useHydrated() && prefersReducedMotion;
  const router = useRouter();
  const siblings = useContext(SiblingsContext);
  const look = questionLook(id, trackMeta(track).tone);
  const passed = useProgress((s) => s.exercises[id]?.status === "passed");
  // Inside lessons (linkTitle) exercises sit under "## Latihan"; on their own page directly under the h1.
  const Heading = linkTitle ? "h3" : "h2";
  const solved = mood === "happy";
  const talking = showHint || solved;
  const action = solved || (showHint && mood) ? mood! : look.pose;
  const enter = reduce || type === "cyber" ? {} : { initial: look.from, whileInView: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }, viewport: { once: true }, transition: SPRING };

  return (
    <section
      ref={scope}
      aria-labelledby={`ex-${id}`}
      className="pixel my-8 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-4 p-5 sm:grid-cols-[104px_minmax(0,1fr)] sm:p-6"
      style={{ backgroundColor: `var(--${look.tone}-50)` }}
    >
      {/* The character stands in its own column (no frame); when it has something to say it slides down beside the bubble. */}
      <motion.div
        layout={reduce ? undefined : true}
        transition={SPRING}
        className={cn("relative hidden h-28 items-end justify-center sm:row-span-4 sm:flex", talking ? "self-end" : "self-start")}
      >
        <motion.span key={`hop-${misses}-${solved}`} className="flex h-full justify-center" animate={!reduce && talking ? { y: [0, -22, 0] } : undefined} transition={{ duration: 0.45, ease: "easeOut" }}>
          <motion.span className="flex h-full justify-center motion-reduce:opacity-100! motion-reduce:transform-none!" {...enter}>
            <Buddy action={action} interactive className="h-full" />
          </motion.span>
        </motion.span>
        {showHint && !solved && <Bang key={`bang-${misses}`} />}
      </motion.div>
      <header className="flex flex-wrap items-center gap-2">
        <Pill tone="white">{m.exercise.quest} · {m.exercise.types[type]}</Pill>
        <motion.span className={cn("ml-auto flex h-14 items-end sm:hidden motion-reduce:opacity-100! motion-reduce:transform-none!", talking && "invisible")} {...enter}>
          <Buddy action={action} className="h-14" />
        </motion.span>
        {passed && (
          <Pill tone="white" icon={<CheckCircle weight="fill" color="var(--success)" aria-hidden="true" />}>
            {m.exercise.passed}
          </Pill>
        )}
      </header>
      <div className="flex flex-col gap-1">
        <Heading id={`ex-${id}`} className="text-title">
          {linkTitle ? (
            <Link href={`/latihan/${id}`} className="rounded-pill hover:underline">
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
        <p className="text-body font-semibold">
          <Rich text={prompt} />
        </p>
        {exercise && <Guidance exercise={exercise} attempt={attempt} feedback={feedback} boss={boss}/> }
      </div>
      {children}
      {solved ? (
        <div className="flex flex-col gap-3 sm:col-start-2">
          <Bubble key="why" text={explain ?? m.exercise.correct} title={m.exercise.why} icon={CheckCircle} tone="teal" action={action} />
          {siblings.length > 1 && (
            <button
              type="button"
              onClick={() => {
                const others = siblings.filter((s) => s !== id);
                const next = others[Math.floor(Math.random() * others.length)]!;
                router.push(`/latihan/${next}`);
              }}
              className="pixel-btn flex w-fit cursor-pointer items-center gap-2 self-end bg-teal-400 px-4 py-2 font-pixel text-body-lg text-ink transition-transform hover:-translate-y-0.5"
            >
              {m.exercise.nextRandom}
              <ArrowRight weight="bold" size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      ) : (
        showHint && <Bubble key={`hint-${misses}`} text={hint} title={m.exercise.hintTitle} icon={Lightbulb} tone="sun" action={action} />
      )}
      {showHint && exercise && <Remedial exercise={exercise} misses={misses} boss={boss} />}
    </section>
  );
}

/** RPG "!" that pops over the character's head when it has something to say. */
function Bang() {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="pixel absolute -top-4 right-0 grid size-8 place-items-center bg-sun-400 font-pixel text-h3 text-ink"
      initial={reduce ? false : { scale: 0, y: 10, rotate: -30 }}
      animate={{ scale: [0, 1.35, 1], y: 0, rotate: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
    >
      !
    </motion.span>
  );
}

/** What the character says (hint or why it's right), typed out like an RPG dialog box. */
function Bubble({ text, title, icon: Icon, tone, action }: { text: string; title: string; icon: Icon; tone: "sun" | "teal"; action: BuddyAction }) {
  const reduce = useReducedMotion();
  const { typed, done } = useTypewriter(text);

  return (
    <div className="flex items-end gap-3">
      <span className="flex h-16 shrink-0 items-end sm:hidden">
        <Buddy action={action} className="h-16" />
      </span>
      <motion.div
        className="pixel relative flex-1 bg-surface"
        style={{ transformOrigin: "left bottom" }}
        initial={reduce ? false : { opacity: 0, scale: 0.5, x: -20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ ...SPRING, delay: reduce ? 0 : 0.3 }}
      >
        {/* Tail toward the character. */}
        <span aria-hidden="true" className="absolute bottom-4 -left-[13px] border-y-[8px] border-r-[10px] border-y-transparent border-r-ink" />
        <p className="flex items-center gap-2 border-b-[3px] border-ink px-4 py-2 font-pixel text-body-lg text-ink" style={{ backgroundColor: `var(--${tone}-${tone === "sun" ? "400" : "300"})` }}>
          <Icon weight="fill" size={20} aria-hidden="true" />
          {title}
        </p>
        <p role="status" className="min-h-12 px-4 py-3 text-body">
          <span className="sr-only">{text.replaceAll("`", "")}</span>
          <span aria-hidden="true">
            <Rich text={typed} />
            {!done && <span className="ml-0.5 inline-block animate-blink">▌</span>}
          </span>
        </p>
      </motion.div>
    </div>
  );
}
