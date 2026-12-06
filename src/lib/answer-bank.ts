import type { Exercise } from "./exercise";
import { shuffleLines } from "./parsons";
import { startsFromStarter } from "./slots";

const DECOYS = 2;
const MAX_LINES = 6;
// Lines that are only brackets or punctuation make useless chips.
const trivial = (l: string) => /^[\s{}()[\];,<>/]*$/.test(l) || /^<\/?\w+>$/.test(l);

/** Solution lines a learner has to add: in the solution, missing from the starter. */
export function missingLines(starter: string, solution: string): string[] {
  const have = new Set(starter.split("\n").map((l) => l.trim()));
  const out = solution.split("\n").map((l) => l.trim()).filter((l) => l && !have.has(l) && !trivial(l));
  return [...new Set(out)];
}

function answersOf(e: Exercise): string[] {
  if (e.type === "fill-blank") return e.answers.map((a) => a[0]!);
  if (e.type === "code-challenge") return startsFromStarter(e.starter, e.solution) ? missingLines(e.starter, e.solution) : [];
  return [];
}

/** Stable pick from `pool`, seeded by the id. */
function pick(id: string, pool: string[], n: number) {
  if (pool.length < 2) return pool.slice(0, n);
  return shuffleLines(id, pool.length).slice(0, n).map((i) => pool[i]!);
}

/**
 * Draggable answer chips: the right answers plus a couple of decoys taken from other exercises of
 * the same course and type, shuffled. Undefined when a bank would not help (too many lines).
 */
export function answerBank(e: Exercise, all: Exercise[]): string[] | undefined {
  const right = answersOf(e);
  if (!right.length || right.length > MAX_LINES) return undefined;
  const accepted = new Set((e.type === "fill-blank" ? e.answers.flat() : right).map((a) => a.toLowerCase()));
  const pool = [...new Set(all.filter((x) => x.id !== e.id && x.track === e.track && x.type === e.type).flatMap(answersOf))].filter(
    (a) => !accepted.has(a.toLowerCase()),
  );
  const chips = [...new Set([...right, ...pick(e.id, pool, DECOYS)])];
  return shuffleLines(e.id + "#bank", chips.length).map((i) => chips[i]!);
}
