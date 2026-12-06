import type { Exercise } from "./exercise";
import { shuffleLines } from "./parsons";
import { startsFromStarter } from "./slots";

const DECOYS = 2;
// Below this many chips a bank gives the answer away, so near-miss decoys fill it up.
const MIN_CHIPS = 3;

// Small edits that turn a right line into a believable wrong one.
const SWAPS: [RegExp, string][] = [
  [/_blank/, "_new"],
  [/\bhref=/, "src="],
  [/\bsrc=/, "href="],
  [/===/, "="],
  [/(?<![=!<>])==(?!=)/, "="],
  [/\.length\b/, ".size"],
  [/\.push\(/, ".add("],
  [/=>/, "->"],
  [/addEventListener\((["'])(\w+)/, "addEventListener($1on$2"],
  [/querySelector\((["'])#/, "getElementById($1#"],
  [/\bdisplay:\s*flex\b/, "display: flexbox"],
  [/\bjustify-content\b/, "align-text"],
  [/\balign-items\b/, "align-text"],
  [/(?<![-\w])color:/, "font-color:"],
  [/\bconsole\.log\(/, "console.print("],
  [/\bprint\(/, "Print("],
  [/<ul>/, "<ol>"],
];

/** Believable wrong versions of a right answer: an attribute left out, a swapped keyword, a number off by one. */
export function nearMisses(answer: string): string[] {
  const out = SWAPS.map(([re, to]) => answer.replace(re, to));
  const attrs = [...answer.matchAll(/\s[\w-]+="[^"]*"/g)];
  if (attrs.length) out.push(answer.replace(attrs.at(-1)![0], ""));
  const num = answer.match(/\d+/);
  if (num) out.push(answer.replace(num[0], String(Number(num[0]) + 1)));
  return [...new Set(out)].filter((x) => x !== answer && x.trim());
}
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
  const misses = right.flatMap(nearMisses).filter((a) => !accepted.has(a.toLowerCase()));
  // Code lines get a near miss first (pool lines from other exercises are easy to rule out); short tokens use the pool.
  const lines = e.type === "code-challenge";
  let decoys = lines ? [...pick(e.id, misses, 1), ...pick(e.id, pool, DECOYS - 1)] : pick(e.id, pool, DECOYS);
  const short = MIN_CHIPS - right.length - decoys.length;
  if (short > 0) decoys = [...decoys, ...pick(e.id + "#more", [...misses, ...pool].filter((d) => !decoys.includes(d)), short)];
  // Right answers keep their repeats (two blanks both "h1" get two chips); decoys never repeat them.
  const chips = [...right, ...new Set(decoys.filter((d) => !right.includes(d)))];
  return shuffleLines(e.id + "#bank", chips.length).map((i) => chips[i]!);
}
