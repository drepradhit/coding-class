"use client";

const VARS = ["--accent-pink", "--accent-purple", "--accent-blue", "--accent-yellow", "--accent-green"];

/** Confetti in the pastel accents (DESIGN.md §6). Lazy-loaded, skipped for reduced motion. */
export async function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const style = getComputedStyle(document.documentElement);
  const colors = VARS.map((v) => style.getPropertyValue(v).trim()).filter(Boolean);
  const { default: fire } = await import("canvas-confetti");
  void fire({ particleCount: 90, spread: 75, startVelocity: 38, origin: { y: 0.75 }, colors, disableForReducedMotion: true });
}

export const SHAKE = { x: [0, -6, 6, -4, 4, 0] };
