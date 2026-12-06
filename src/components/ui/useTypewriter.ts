"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * RPG-style text reveal. Returns the visible part and whether it is done; reduced motion shows it all.
 * Remount (key) the caller to restart it for new text. Backtick pairs stay closed so half-typed `code` renders.
 */
export function useTypewriter(text: string, { delay = 450, speed = 18 } = {}) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce || n >= text.length) return;
    const t = setTimeout(() => setN((x) => x + 1), n === 0 ? delay : speed);
    return () => clearTimeout(t);
  }, [n, text.length, reduce, delay, speed]);
  let typed = text.slice(0, reduce ? text.length : n);
  if ((typed.match(/`/g)?.length ?? 0) % 2) typed = typed.endsWith("`") ? typed.slice(0, -1) : typed + "`";
  return { typed, done: reduce || n >= text.length };
}
