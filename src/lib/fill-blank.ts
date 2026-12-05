export type Segment = { text: string } | { blank: number };

/** "<[[0]]>Hai</[[1]]>" -> text and numbered blank segments. */
export function parseBlanks(code: string): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  for (const m of code.matchAll(/\[\[(\d+)\]\]/g)) {
    if (m.index > last) out.push({ text: code.slice(last, m.index) });
    out.push({ blank: Number(m[1]) });
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push({ text: code.slice(last) });
  return out;
}

// Case, extra whitespace and quote style don't make an answer wrong (CONTENT_GUIDE §4).
const normalize = (s: string) => s.trim().replace(/\s+/g, " ").replace(/'/g, '"').toLowerCase();

export function checkBlank(input: string, answers: string[]) {
  const v = normalize(input);
  return v !== "" && answers.some((a) => normalize(a) === v);
}
