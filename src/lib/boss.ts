import type { Exercise } from "./exercise";

export const BOSS_ROUNDS = 3;
export const BOSS_HEARTS = 3;

export const bossKey = (track: string, module: string) => `${track}/${module}`;
export const bossUrl = (track: string, module: string) => `/belajar/${track}/boss/${module}`;

/** Code challenges take too long for a fight; everything else can be a round. */
export const fightable = (e: Exercise) => e.type !== "code-challenge";

/** Up to BOSS_ROUNDS exercises spread evenly over the area, so the fight covers all of it. */
export function pickRounds<T>(pool: T[], rounds = BOSS_ROUNDS): T[] {
  if (pool.length <= rounds) return pool;
  return Array.from({ length: rounds }, (_, i) => pool[Math.round((i * (pool.length - 1)) / (rounds - 1))]!);
}
