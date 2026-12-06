"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Sprite } from "./Sprite";

export type MascotMood = "idle" | "think" | "happy";

/** Exercise buddy: idle while you answer, thinking after a wrong answer, jumping on a right one. */
export function Mascot({ mood, className }: { mood: MascotMood; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden="true" className={cn("grid place-items-center overflow-hidden", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mood}
          className="block h-[78%]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: mood === "happy" ? 8 : 0 }}
          // Happy hops once, like a sprite on a level-clear.
          animate={reduce || mood !== "happy" ? { opacity: 1, y: 0 } : { opacity: 1, y: [8, -6, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.1 : mood === "happy" ? 0.45 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Sprite mood={mood} className="h-full w-auto" />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
