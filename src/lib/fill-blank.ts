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

// Markup names and SQL keywords fold case. Paths, entities, identifiers,
// quoted literals and embedded JavaScript keep their spelling.
export function blankMode(id: string, answers: string[]) {
  if (id.startsWith("sql-") && answers.every((x) => /^[a-z ]+$/i.test(x)))
    return "keyword";
  if (
    /^html-/.test(id) &&
    !/^html-(path|entity|api)-/.test(id) &&
    answers.every((x) => /^[a-z][a-z0-9-]*$/i.test(x) && x === x.toLowerCase())
  )
    return "keyword";
  if (
    /^uiux-|^mulai-ngoding-(stack|web|domain|keyboard|vscode|internet)-/.test(
      id,
    )
  )
    return "prose";
  return "code";
}
export function checkBlank(input: string, answers: string[], id = "") {
  const mode = blankMode(id, answers);
  function normalize(value: string) {
    const s = value.trim();
    return mode === "code"
      ? s
      : s.normalize("NFC").replace(/\s+/g, " ").toLowerCase();
  }
  return (
    !!input.trim() && answers.some((a) => normalize(a) === normalize(input))
  );
}
