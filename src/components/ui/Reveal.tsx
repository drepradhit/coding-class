"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Staggered entrance (DESIGN.md §6): fade + y 16→0, 50ms per index, capped so the total stays under 400ms. */
export function Reveal({ index = 0, className, children }: { index?: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.15 : 0.35, delay: reduce ? 0 : Math.min(index, 7) * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
