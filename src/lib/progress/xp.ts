// XP rules from TECH_SPEC §5.2.
export const XP = { lesson: 10, retry: 10, streak7: 50, boss: 50 } as const;

export const levelFromXp = (xp: number) => Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1;
const xpForLevel = (level: number) => 50 * (level - 1) ** 2;

/** 0..1 progress from the current level's floor to the next level. */
export function levelProgress(xp: number) {
  const level = levelFromXp(xp);
  const floor = xpForLevel(level);
  return (xp - floor) / (xpForLevel(level + 1) - floor);
}

/** Full XP on the first attempt, a flat 10 after retries, nothing for an exercise already passed. */
export function exerciseXp(baseXp: number, attempts: number, alreadyPassed: boolean) {
  if (alreadyPassed) return 0;
  return attempts <= 1 ? baseXp : XP.retry;
}
