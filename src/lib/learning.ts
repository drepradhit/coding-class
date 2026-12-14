export type Walk = {
  track: string;
  title: string;
  goal: string;
  recap: string[];
  start: string;
  action: string;
  end: string;
  variant: string;
  other: string;
  preview?: string[];
};
export function promptFor(
  title: string,
  task: string,
  attempt: string,
  feedback: string,
  en: boolean,
) {
  // Only copy attempts made entirely of public task vocabulary. Never copy private editor buffers.
  const tokens = (s: string) => s.match(/[\p{L}\p{N}_]+/gu) ?? [];
  const known = new Set(tokens(task));
  const safe =
    attempt.length <= 350 &&
    !/[@:/\\]|\d{5}|password|token|secret|sandi|bearer/i.test(attempt) &&
    tokens(attempt).every((w) => known.has(w));
  return [
    title,
    task,
    safe && attempt && (en ? "Attempt" : "Percobaan") + " · " + attempt,
    feedback,
    en
      ? "Explain this step to a beginner. Give a different example and a clue."
      : "Jelaskan langkah ini untuk pemula. Beri contoh lain dan satu petunjuk.",
  ]
    .filter(Boolean)
    .join("\n");
}
