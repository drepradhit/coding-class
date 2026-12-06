const COMMENT = /^\s*(\/\/.*|\/\*.*\*\/|<!--.*-->|#.*)$/;
// Comments that only say "write here" are replaced by the slots; real instructions stay above them.
const PLACEHOLDER = /di sini|here|tulis|write/i;

/**
 * Empty answer slots in a starter: `n` blank lines (with the comment's indentation) at the first
 * comment, or at the end when there is none. Returns the new code and the slot line numbers (1-based).
 */
export function withSlots(starter: string, n: number): { code: string; lines: number[] } {
  const rows = starter.split("\n");
  const at = rows.findIndex((r) => COMMENT.test(r));
  const indent = at < 0 ? "" : /^\s*/.exec(rows[at]!)![0];
  const replace = at >= 0 && PLACEHOLDER.test(rows[at]!);
  const start = at < 0 ? rows.length : replace ? at : at + 1;
  rows.splice(start, replace ? 1 : 0, ...Array<string>(n).fill(indent));
  return { code: rows.join("\n"), lines: Array.from({ length: n }, (_, i) => start + i + 1) };
}

/** Chips only make sense when the learner adds lines to the starter, not rewrites its lines. */
export function startsFromStarter(starter: string, solution: string): boolean {
  const have = new Set(solution.split("\n").map((l) => l.trim()));
  return starter
    .split("\n")
    .filter((l) => l.trim() && !COMMENT.test(l))
    .every((l) => have.has(l.trim()));
}
