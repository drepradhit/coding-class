"use client";

import { motion, useReducedMotion } from "motion/react";
import { clampPercent, ringOffset } from "@/lib/progress-math";

type ProgressRingProps = {
  value: number;
  label: string;
  size?: number;
  stroke?: number;
  /** CSS color, normally a track token such as "var(--coral-700)" */
  color?: string;
  className?: string;
};

export function ProgressRing({
  value,
  label,
  size = 48,
  stroke = 5,
  color = "var(--teal-700)",
  className,
}: ProgressRingProps) {
  const reduce = useReducedMotion();
  const pct = clampPercent(value);
  const r = (size - stroke) / 2;
  const full = ringOffset(0, r);
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={className}
    >
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-sunken)" strokeWidth={stroke} />
      {/* stroke-dashoffset is the only way to fill a ring; it paints without layout. */}
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={full}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        initial={{ strokeDashoffset: reduce ? ringOffset(pct, r) : full }}
        whileInView={{ strokeDashoffset: ringOffset(pct, r) }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
