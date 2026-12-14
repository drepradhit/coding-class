// Runs after `velite --strict` (see package.json). Exits non-zero when content is invalid.
import { readdirSync, readFileSync } from "node:fs";
import { basename } from "node:path";
import { chromium } from "@playwright/test";
import { exercises } from "#exercises";
import { checkContent } from "../src/lib/content-check";
import { buildTestDoc, gradeJs, type TestResult } from "../src/lib/grade";
import { nodeWorker } from "../src/lib/runners/node-worker";
import { REF_LANGS, refEntries, type RefLang } from "../src/lib/reference";
import { TRACKS } from "../src/lib/tracks";

const read = (f: string) =>
  JSON.parse(readFileSync(new URL(`../.velite/${f}`, import.meta.url), "utf8"));
const ids = exercises.map((e) => e.id);
const errors = checkContent({
  tracks: read("tracks.json"),
  lessons: read("lessons.json"),
  exerciseIds: new Set(ids),
});

// Registry vs files on disk.
const dir = new URL("../content/exercises/", import.meta.url);
const files = readdirSync(dir, { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".ts") && f !== "index.ts")
  .map((f) => basename(f, ".ts"));
// A course pack (`<track>.ts`) holds many exercises of one course; any other file holds exactly one.
const packs = files.filter((f) => f in TRACKS);
for (const f of files)
  if (!packs.includes(f) && !ids.includes(f))
    errors.push(`content/exercises: ${f}.ts belum didaftarkan di index.ts`);
for (const e of exercises) {
  if (!files.includes(e.id) && !packs.includes(e.track))
    errors.push(
      `latihan ${e.id}: nama file harus ${e.id}.ts atau masuk pack ${e.track}.ts`,
    );
  if (!(e.track in TRACKS))
    errors.push(`latihan ${e.id}: track "${e.track}" tidak dikenal`);
}
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
for (const id of new Set(dup)) errors.push(`latihan ${id}: id duplikat`);

// Reference entries: unique slugs per language (schema itself is enforced when the module loads).
for (const lang of Object.keys(REF_LANGS) as RefLang[]) {
  const slugs = refEntries(lang).map((e) => e.slug);
  for (const s of new Set(slugs.filter((x, i) => slugs.indexOf(x) !== i)))
    errors.push(`referensi ${lang}: slug duplikat "${s}"`);
}

// Run authored code in the same isolated engines learners use.
import { getExercise } from "../src/lib/exercises";
import { checkBlank } from "../src/lib/fill-blank";
import { checkOrder, initialOrder, independent } from "../src/lib/parsons";
import { runJs } from "../src/lib/runners/js";
import { walkthrough } from "../content/walkthroughs";
const verify = (id: string, ok: boolean, detail: string) => {
  if (!ok) errors.push(id + " · " + detail);
};
for (const entry of exercises) {
  if (entry.type === "cyber") continue;
  for (const locale of ["id", "en"] as const) {
    const e = getExercise(entry.id, locale)!;
    const key = locale + "/" + e.id;
    verify(
      key,
      !!e.en && !!e.walk?.recap.length && !!e.hint.trim() && !!e.prompt.trim(),
      "missing copy",
    );
    if (e.type === "quiz") {
      const check = (n: number) => !!e.options[n]?.correct;
      const answer = e.options.findIndex((o) => o.correct);
      verify(
        key,
        new Set(e.options.map((o) => o.text.trim())).size === 4 &&
          !check(-1) &&
          check(answer) &&
          e.options.every(
            (o, i) => !!o.explain.trim() && (i === answer || !check(i)),
          ) &&
          check(answer),
        "quiz contract",
      );
    } else if (e.type === "fill-blank") {
      e.answers.forEach((a, i) => {
        const check = (x: string) => checkBlank(x, a, e.id);
        verify(
          key,
          e.code.split("[[" + i + "]]").length === 2 &&
            a.every(check) &&
            !check("") &&
            !check("___wrong___") &&
            check(" " + a[0] + " "),
          "blank " + i,
        );
      });
    } else if (e.type === "parsons") {
      const order = e.lines.map((_, i) => i);
      const check = (o: number[]) =>
        checkOrder(e.lines, o, e.id).every(Boolean);
      verify(
        key,
        check(order) &&
          !check([]) &&
          !check(initialOrder(e.id, e.lines)) &&
          check(order),
        "arrangement",
      );
      for (const g of independent[e.id] ?? []) {
        const alt = [...order];
        g.forEach((n, i) => {
          alt[n] = g[(i + 1) % g.length]!;
        });
        verify(key, check(alt), "independent group " + g);
      }
    } else if (e.type === "code-challenge") {
      verify(
        key,
        e.tests.every((t) => !!t.name.trim()) &&
          new Set(e.tests.map((t) => t.name)).size === e.tests.length,
        "test descriptions",
      );
    }
  }
}
const checked = new Set<string>();
for (const l of read("lessons.json")) {
  if (l.trackSlug === "cyber") continue;
  const key = l.trackSlug + "/" + l.slug;
  const w = walkthrough(key, l.locale);
  verify(
    key,
    w.title === l.title &&
      w.start !== w.variant &&
      w.end !== w.other &&
      w.recap.length > 0,
    "walkthrough",
  );
  if (
    w.track === "javascript" &&
    w.action.startsWith("(") &&
    !checked.has(key)
  ) {
    for (const [input, out] of [
      [w.start, w.end],
      [w.variant, w.other],
    ]) {
      const run = await runJs(input + "\nconsole.log(" + w.action + ");", {
        createWorker: nodeWorker,
      });
      verify(
        key,
        run.logs[0]?.text === out,
        JSON.stringify(run.logs) + " != " + out,
      );
    }
    checked.add(key);
  }
}
// Exercise distinct implementations and declarations, including asynchronous results.
function alternativeJs(id: string, source: string) {
  const solutions: Record<string, string> = {
    "javascript-asyncawait-03": "const doubleAsync = n => Promise.resolve(n+n)",
    "javascript-promise-03":
      "async function promiseAll(values) { const out=[]; for(const item of values) out.push(await item); return out }",
    "javascript-loop-02": "const sumTo = n => n*(n+1)/2",
    "javascript-array-03":
      "function sumArray(nums) { let total=0; for(const n of nums) total+=n; return total }",
    "javascript-arrow-03":
      "const applyTwice = (value, fn) => { const once=fn(value); return fn(once) }",
    "js-jumlah-01": "const jumlah = arr => arr.reduce((sum,n)=>sum+n,0)",
  };
  return (
    solutions[id] ??
    source
      .replace(
        /^(async )?function (\w+)\(/,
        (_match, asyncFlag, name) =>
          "const " + name + " = " + (asyncFlag ?? "") + "function (",
      )
      .replace(/^class (\w+) /, "const $1 = class $1 ")
  );
}
const browser = await chromium.launch();
try {
  const context = await browser.newContext();
  await context.route("**/*", (route) => route.abort());
  for (const raw of exercises) {
    if (raw.type !== "code-challenge") continue;
    const e = getExercise(raw.id)!;
    if (e.type !== "code-challenge") throw Error(raw.id);
    const alternative =
      e.runner === "js"
        ? alternativeJs(e.id, e.solution)
        : e.solution
            .replace(/="([^"'<>]*)"/g, "='$1'")
            .replace(
              /<(\/?)([a-z][\w-]*)/g,
              (_, slash, tag) => "<" + slash + tag.toUpperCase(),
            );
    verify(e.id, alternative !== e.solution, "identical alternative");
    const chips = (e.bank ?? []).map((chip): [string, string, boolean] => {
      const lines = e.starter.split("\n");
      const pos = e.slots![0]! - 1;
      lines[pos] += chip;
      return ["bank " + chip, lines.join("\n"), e.solution.includes(chip)];
    });
    if (chips.length)
      verify(
        e.id,
        chips.filter((x) => x[2]).length === 1,
        "bank needs one solution",
      );
    const wrong =
      e.runner === "js" ? "const incorrect = 0;" : "<div>incorrect</div>";
    for (const [kind, code, pass] of [
      ["empty", "", false],
      ["starter", e.starter, false],
      ["wrong", wrong, false],
      ["reference", e.solution, true],
      ["retry", alternative, true],
      ...chips,
    ] as const) {
      let results: TestResult[];
      if (e.runner === "js")
        results = (await gradeJs(code, e.tests, nodeWorker)).results;
      else {
        const page = await context.newPage();
        try {
          await page.setContent(buildTestDoc(code, e.tests));
          results = (await (
            await page.waitForFunction(
              () =>
                (window as unknown as { __ccResults?: TestResult[] })
                  .__ccResults,
            )
          ).jsonValue()) as TestResult[];
        } finally {
          await page.close();
        }
      }
      verify(
        e.id,
        results.every((t) => t.passed) === pass,
        kind +
          " · " +
          results
            .filter((t) => !t.passed)
            .map((t) => t.message)
            .join(", "),
      );
    }
  }
} finally {
  await browser.close();
}
if (errors.length) {
  console.error(
    `content:check gagal (${errors.length} masalah):\n- ${errors.join("\n- ")}`,
  );
  process.exit(1);
}
console.log(
  `content:check lulus (${read("lessons.json").length} materi, ${exercises.length} latihan)`,
);
