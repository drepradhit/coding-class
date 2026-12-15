// Run against the production server in guest mode. Keep route evidence separate
// from editorial sign-off; an HTTP 200 cannot certify instructional quality.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { exercises } from "#exercises";
import { trace } from "../src/components/learning/trace";
import { walkthrough } from "../content/walkthroughs";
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
for (const [path, row] of Object.entries(ledger.lessons) as [
  string,
  (typeof ledger.lessons)[string],
][]) {
  const key = row.track + "/" + row.slug,
    w = walkthrough(key, row.locale);
  row.visual = [w.start, w.action, w.end, w.variant, w.other];
  row.animation = [false, true].map(
    (second) => trace(w, second, row.locale === "en").kind,
  );
  row.change = row.missing.length
    ? "Walkthrough, transfer and restored inline exercises"
    : "Walkthrough, transfer and illustrated notes";
  row.status = "authored";
  row.test = "pnpm content:check + scripts/audit-routes.mts";
  row.editorialReview ??= "pending";
  const source = readFileSync(path, "utf8");
  for (const id of row.ids)
    if (!source.includes('id="' + id + '"'))
      failures.push(path + " missing " + id);
  check("/belajar/" + key, row.locale, row, [
    'data-walk="' + row.track + '"',
    'data-stage="' + row.animation[0] + '"',
    'data-compare=""',
    ...row.ids.map((id: string) => 'id="ex-' + id + '"'),
  ]);
}
for (const e of exercises) {
  if (e.type === "cyber") continue;
  const row = ledger.exercises[e.id];
  row.status = "contract-audited";
  const single = "content/exercises/" + e.track + "/" + e.id + ".ts";
  const source = existsSync(single)
    ? single
    : "content/exercises/" + e.track + ".ts";
  if (!readFileSync(source, "utf8").includes('"' + e.id + '"'))
    failures.push("unknown source " + e.id);
  row.lesson ??= row.source?.endsWith(".mdx") ? row.source : null;
  row.source = source;
  row.editorialReview ??= "pending";
  row.visual = Object.fromEntries(
    (["id", "en"] as const).map((locale) => {
      const w = walkthrough(e.id, locale);
      return [locale, [w.start, w.action, w.end, w.variant, w.other]];
    }),
  );
  row.prompt = [e.prompt, e.en?.prompt];
  row.criteria =
    e.type === "quiz"
      ? e.options.find((x) => x.correct)?.explain
      : e.type === "fill-blank"
        ? e.answers
        : e.type === "parsons"
          ? e.lines
          : e.tests.map((t) => t.name);
  row.change = "Localized guidance, hint ladder and practice";
  row.contract =
    e.type === "quiz"
      ? "one of four + option feedback"
      : e.type === "parsons"
        ? "ordered lines + declared permutations"
        : e.type === "fill-blank"
          ? "per-gap tokens + explicit alternatives"
          : e.runner + " · " + e.tests.map((t) => t.name).join(" / ");
  row.test = "pnpm content:check";
  for (const lang of ["id", "en"])
    check("/latihan/" + e.id, lang, row, [
      'id="ex-' + e.id + '"',
      lang === "en" ? "Worked example" : "Contoh lain",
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
