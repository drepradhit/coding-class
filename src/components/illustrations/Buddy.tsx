"use client";

import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";
import { useEffect, useState } from "react";
import { PixelIcon } from "@/components/ui/PixelIcon";
import type { Avatar, Pose } from "@/lib/avatar";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";
import { Sprite } from "./Sprite";

export type BuddyAction = "idle" | "wave" | "happy" | "sad" | "think" | "victory" | "ready" | "walk" | "carry";

/** Frame loops, [pose, ms]. A single frame holds still. */
export const FRAMES: Record<BuddyAction, [Pose, number][]> = {
  idle: [
    ["idle", 3200],
    ["blink", 140],
  ],
  wave: [
    ["wave1", 220],
    ["wave2", 220],
  ],
  happy: [["happy", 0]],
  sad: [["sad", 0]],
  think: [["think", 0]],
  victory: [
    ["happy", 320],
    ["wave1", 320],
  ],
  ready: [["point", 0]],
  walk: [
    ["walk1", 180],
    ["walk2", 180],
  ],
  carry: [
    ["carry1", 200],
    ["carry2", 200],
  ],
};

// Body motion per action. Steps, not glide, to match the pixel look.
const BODY: Partial<Record<BuddyAction, TargetAndTransition>> = {
  happy: { y: [0, -14, 0], transition: { duration: 0.45, ease: "easeOut" } },
  ready: { y: [0, -6, 0], transition: { duration: 0.3 } },
  victory: { y: [0, -10, 0], transition: { duration: 0.5, repeat: Infinity, repeatDelay: 0.15 } },
  sad: { x: [0, -3, 3, -2, 2, 0], transition: { duration: 0.4 } },
  walk: { y: [0, -2, 0], transition: { duration: 0.36, repeat: Infinity, ease: "linear" } },
  carry: { y: [0, -2, 0], transition: { duration: 0.4, repeat: Infinity, ease: "linear" } },
};

type BuddyProps = {
  action?: BuddyAction;
  /** Override the stored look, e.g. the editor's option previews. */
  avatar?: Avatar;
  /** Short decorative speech bubble. The same message must exist as real text nearby. */
  say?: string;
  /** Waves while the pointer is over it. */
  interactive?: boolean;
  className?: string;
};

/** The learner's own character, animated. Size it with a height in `className`. */
export function Buddy({ action = "idle", avatar, say, interactive, className }: BuddyProps) {
  const stored = useProgress((s) => s.avatar);
  const [hover, setHover] = useState(false);
  const shown = interactive && hover && action === "idle" ? "wave" : action;
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex justify-center", className)}
      onPointerEnter={interactive ? () => setHover(true) : undefined}
      onPointerLeave={interactive ? () => setHover(false) : undefined}
    >
      {say && (
        <span className="pixel absolute bottom-full left-1/2 mb-3 w-max max-w-[11rem] -translate-x-1/2 bg-surface px-2.5 py-0.5 text-center font-pixel text-body-lg leading-tight text-ink">
          {say}
        </span>
      )}
      <Frames key={shown} action={shown} avatar={avatar ?? stored} />
    </span>
  );
}

function Frames({ action, avatar }: { action: BuddyAction; avatar: Avatar }) {
  const prefersReducedMotion = useReducedMotion();
  const reduce = useHydrated() && prefersReducedMotion;
  const seq = FRAMES[action];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce || seq.length < 2) return;
    const t = setTimeout(() => setI((n) => (n + 1) % seq.length), seq[i]![1]);
    return () => clearTimeout(t);
  }, [i, seq, reduce]);

  return (
    <motion.span className="relative block h-full" animate={reduce ? undefined : BODY[action]}>
      <Sprite pose={seq[i]![0]} avatar={avatar} className="h-full w-auto" />
      {!reduce && <Effects action={action} />}
    </motion.span>
  );
}

/** Small extras that say what is happening: coins on a right answer, stars on a win, notes while walking. */
function Effects({ action }: { action: BuddyAction }) {
  const fly = (i: number, repeat = false) => ({
    initial: { opacity: 0, y: 0 },
    animate: { opacity: [0, 1, 0], y: -28 },
    transition: { duration: 0.9, delay: i * 0.15, repeat: repeat ? Infinity : 0, repeatDelay: 0.4 },
  });
  if (action === "happy")
    return [0, 1, 2].map((i) => (
      <motion.span key={i} className="absolute top-0" style={{ left: `${10 + i * 35}%` }} {...fly(i)}>
        <PixelIcon name="coin" size={14} />
      </motion.span>
    ));
  if (action === "victory")
    return [0, 1, 2, 3].map((i) => (
      <motion.span key={i} className="absolute" style={{ left: i % 2 ? "-20%" : "95%", top: `${10 + i * 15}%` }} {...fly(i, true)}>
        <PixelIcon name="star" size={14} />
      </motion.span>
    ));
  if (action === "walk" || action === "carry")
    return (
      <motion.span className="absolute -top-1 -right-3" {...fly(0, true)}>
        <PixelIcon name="note" size={12} />
      </motion.span>
    );
  return null;
}
