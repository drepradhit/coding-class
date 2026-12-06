"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type MascotMood = "idle" | "think" | "happy";

const FACE: Record<MascotMood, React.ReactNode> = {
  idle: (
    <>
      <circle cx="51" cy="54" r="2.6" fill="var(--navy)" />
      <circle cx="69" cy="54" r="2.6" fill="var(--navy)" />
      <path d="M53 64 Q60 69 67 64" stroke="var(--navy)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </>
  ),
  think: (
    <>
      <circle cx="50" cy="52" r="2.6" fill="var(--navy)" />
      <circle cx="68" cy="52" r="2.6" fill="var(--navy)" />
      <path d="M54 66 H66" stroke="var(--navy)" strokeWidth="2.2" strokeLinecap="round" />
      {/* hand on chin */}
      <path d="M40 112 Q40 84 54 76" stroke="var(--teal-500)" strokeWidth="11" fill="none" strokeLinecap="round" />
      <circle cx="56" cy="74" r="6" fill="var(--skin)" />
      {/* thinking dots */}
      <circle cx="90" cy="30" r="3" fill="var(--text-muted)" />
      <circle cx="98" cy="20" r="4" fill="var(--text-muted)" />
      <circle cx="108" cy="9" r="5" fill="var(--text-muted)" />
    </>
  ),
  happy: (
    <>
      <path d="M47 55 Q51 50 55 55" stroke="var(--navy)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M65 55 Q69 50 73 55" stroke="var(--navy)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M51 62 Q60 74 69 62 Z" fill="var(--navy)" />
      <path d="M55 66 Q60 70 65 66" fill="var(--coral-400)" />
      {/* arms up */}
      <path d="M30 112 Q22 80 16 58" stroke="var(--teal-500)" strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M90 112 Q98 80 104 58" stroke="var(--teal-500)" strokeWidth="11" fill="none" strokeLinecap="round" />
      <circle cx="15" cy="54" r="6.5" fill="var(--skin)" />
      <circle cx="105" cy="54" r="6.5" fill="var(--skin)" />
    </>
  ),
};

/** Exercise buddy: idle while you answer, thinking after a wrong answer, celebrating a right one. */
export function Mascot({ mood, className }: { mood: MascotMood; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <path d="M26 120 V110 Q26 88 60 88 Q94 88 94 110 V120 Z" fill="var(--teal-500)" />
      <rect x="53" y="76" width="14" height="14" rx="5" fill="var(--skin-shade)" />
      <circle cx="60" cy="56" r="24" fill="var(--skin)" />
      <path d="M36 56 Q34 28 60 28 Q86 28 84 54 Q78 40 64 42 Q50 38 42 48 Q38 50 36 56 Z" fill="var(--hair)" />
      <circle cx="45" cy="63" r="3.6" fill="var(--coral-400)" opacity="0.55" />
      <circle cx="75" cy="63" r="3.6" fill="var(--coral-400)" opacity="0.55" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.g
          key={mood}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.1 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {FACE[mood]}
        </motion.g>
      </AnimatePresence>
    </svg>
  );
}
