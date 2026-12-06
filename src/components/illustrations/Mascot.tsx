"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type MascotMood = "idle" | "think" | "happy";

// A text-mode buddy that lives in the terminal with you.
const FACE: Record<MascotMood, { face: string; line: string; color: string }> = {
  idle: { face: "(•‿•)", line: "siap", color: "text-secondary" },
  think: { face: "(•_•)?", line: "coba lagi", color: "text-sun-700" },
  happy: { face: "\\(^o^)/", line: "lulus!", color: "text-teal-700" },
};

/** Exercise buddy: idle while you answer, thinking after a wrong answer, celebrating a right one. */
export function Mascot({ mood, className }: { mood: MascotMood; className?: string }) {
  const reduce = useReducedMotion();
  const f = FACE[mood];
  return (
    <span aria-hidden="true" className={cn("grid place-items-center overflow-hidden font-mono", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mood}
          className={cn("flex flex-col items-center gap-1 whitespace-nowrap", f.color)}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.1 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[1em] font-bold">{f.face}</span>
          <span className="text-[0.6em] text-muted">{f.line}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
