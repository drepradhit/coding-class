"use client";

import { motion, useReducedMotion } from "motion/react";
import { siCss, siHtml5, siJavascript, siReact } from "simple-icons";
import { TechIcon } from "./TechIcon";

// Positions mirror the floating avatars in design-reference.png: left middle, right top, left bottom.
const BUBBLES = [
  { icon: siHtml5, className: "top-[46%] -left-7", duration: 6 },
  { icon: siReact, className: "top-[30%] -right-10", duration: 7 },
  { icon: siJavascript, className: "bottom-[18%] -left-6", duration: 5.5 },
  { icon: siCss, className: "bottom-[22%] -right-9", duration: 6.5 },
];

export function FloatingBubbles() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
      {BUBBLES.map((b) => (
        <motion.span
          key={b.icon.slug}
          className={`absolute grid size-15 place-items-center rounded-pill bg-surface shadow-[var(--ring-avatar),var(--shadow-float)] ${b.className}`}
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        >
          <TechIcon icon={b.icon} size={28} />
        </motion.span>
      ))}
    </div>
  );
}
