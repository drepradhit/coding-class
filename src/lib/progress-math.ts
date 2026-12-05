export function clampPercent(value: number) {
  return Number.isNaN(value) ? 0 : Math.min(100, Math.max(0, value));
}

export function ringOffset(percent: number, radius: number) {
  return 2 * Math.PI * radius * (1 - clampPercent(percent) / 100);
}
