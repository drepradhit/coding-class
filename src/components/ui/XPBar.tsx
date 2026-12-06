"use client";

import { motion, useReducedMotion } from "motion/react";
import { clampPercent } from "@/lib/progress-math";
import { cn } from "@/lib/utils";

type XPBarProps = { value: number; max: number; label: string; className?: string };

export function XPBar({ value, max, label, className }: XPBarProps) {
  const reduce = useReducedMotion();
  const pct = clampPercent(max > 0 ? (value / max) * 100 : 0);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("pixel h-3 w-full overflow-hidden bg-surface-sunken", className)}
    >
      <motion.div
        className="h-full origin-left bg-teal-400 shadow-[inset_0_-3px_0_rgb(31_32_64/0.2)]"
        initial={{ scaleX: reduce ? pct / 100 : 0 }}
        whileInView={{ scaleX: pct / 100 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
