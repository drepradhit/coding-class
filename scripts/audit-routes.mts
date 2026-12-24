import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { exercises } from "#exercises";
const base = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";
const file = "docs/course-qa/ledger.json";
const ledger = JSON.parse(readFileSync(file, "utf8"));
const jobs: Array<() => Promise<void>> = [];
const failures: string[] = [];
let hits = 0;
function check(
  path: string,
  locale: string,
  row: Record<string, unknown>,
  markers: string[],
) {
  jobs.push(async () => {
    const response = await fetch(new URL(path, base), {
      headers: { cookie: "cc-lang=" + locale },
      redirect: "manual",
      signal: AbortSignal.timeout(60000),
    });
    const html = (await response.text()).split(
      "<script>self.__next_f.push",
    )[0]!;
    const missing = markers.filter((s) => !html.includes(s));
    const result = response.status === 200 && !missing.length ? "pass" : "fail";
    row[locale + "Route"] = result;
    if (result === "fail")
      failures.push([path, locale, response.status, ...missing].join(" "));
    if (++hits % 200 === 0) console.log(hits, failures.length);
  });
}
for (const l of JSON.parse(readFileSync(".velite/lessons.json", "utf8")))
  check("/belajar/" + l.trackSlug + "/" + l.slug, l.locale, {}, l.exercises.map((id: string) => 'id="ex-' + id + '"'));
delete ledger.lessons;
const known = new Set(exercises.map((e) => e.id));
for (const id of Object.keys(ledger.exercises)) if (!known.has(id)) delete ledger.exercises[id];
for (const e of exercises) {
  const row = (ledger.exercises[e.id] ??= { type: e.type, track: e.track });
  row.status = "contract-audited";
  // One file per exercise, a folder of packs, or one pack per course.
  const folder = "content/exercises/" + e.track;
  const single = folder + "/" + e.id + ".ts";
  const pack = existsSync(folder)
    ? readdirSync(folder).map((f) => folder + "/" + f).find((f) => readFileSync(f, "utf8").includes('"' + e.id + '"'))
    : undefined;
  const source = existsSync(single) ? single : (pack ?? folder + ".ts");
  // Pentest ids are built from the lesson name, so the literal id is not in the pack.
  if (e.track !== "cyber" && !readFileSync(source, "utf8").includes('"' + e.id + '"'))
    failures.push("unknown source " + e.id);
  row.lesson ??= row.source?.endsWith(".mdx") ? row.source : null;
  row.source = source;
  row.editorialReview ??= "pending";
  row.prompt = [e.prompt, e.en?.prompt];
  row.criteria =
    e.type === "quiz"
      ? e.options.find((x) => x.correct)?.explain
      : e.type === "fill-blank"
        ? e.answers
        : e.type === "parsons"
          ? e.lines
          : e.type === "terminal" || e.type === "canvas"
            ? e.steps.map((s) => s.text)
            : e.tests.map((t) => t.name);
  row.change = "Localized guidance, hint ladder and practice";
  row.contract =
    e.type === "quiz"
      ? "one of four + option feedback"
      : e.type === "parsons"
        ? "ordered lines + declared permutations"
        : e.type === "fill-blank"
          ? "per-gap tokens + explicit alternatives"
          : e.type === "terminal"
            ? "folder state after each step"
          : e.type === "canvas"
            ? "layout rules after each step"
          : e.runner + " · " + e.tests.map((t) => t.name).join(" / ");
  row.test = "pnpm content:check";
  for (const lang of ["id", "en"])
    check("/latihan/" + e.id, lang, row, [
      'id="ex-' + e.id + '"',
    ]);
}
let index = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (index < jobs.length) {
      const job = jobs[index++]!;
      try {
        await job();
      } catch (error) {
        failures.push(String(error));
      }
    }
  }),
);
console.log({ hits, failed: failures.length });
if (failures.length) {
  console.error(failures.slice(0, 10));
  process.exitCode = 1;
} else writeFileSync(file, JSON.stringify(ledger, null, 2) + "\n");
