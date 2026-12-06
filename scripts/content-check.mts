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

const read = (f: string) => JSON.parse(readFileSync(new URL(`../.velite/${f}`, import.meta.url), "utf8"));
const ids = exercises.map((e) => e.id);
const errors = checkContent({ tracks: read("tracks.json"), lessons: read("lessons.json"), exerciseIds: new Set(ids) });

// Registry vs files on disk.
const dir = new URL("../content/exercises/", import.meta.url);
const files = readdirSync(dir, { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".ts") && f !== "index.ts")
  .map((f) => basename(f, ".ts"));
// A course pack (`<track>.ts`) holds many exercises of one course; any other file holds exactly one.
const packs = files.filter((f) => f in TRACKS);
for (const f of files) if (!packs.includes(f) && !ids.includes(f)) errors.push(`content/exercises: ${f}.ts belum didaftarkan di index.ts`);
for (const e of exercises) {
  if (!files.includes(e.id) && !packs.includes(e.track)) errors.push(`latihan ${e.id}: nama file harus ${e.id}.ts atau masuk pack ${e.track}.ts`);
  if (!(e.track in TRACKS)) errors.push(`latihan ${e.id}: track "${e.track}" tidak dikenal`);
}
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
for (const id of new Set(dup)) errors.push(`latihan ${id}: id duplikat`);

// Reference entries: unique slugs per language (schema itself is enforced when the module loads).
for (const lang of Object.keys(REF_LANGS) as RefLang[]) {
  const slugs = refEntries(lang).map((e) => e.slug);
  for (const s of new Set(slugs.filter((x, i) => slugs.indexOf(x) !== i))) errors.push(`referensi ${lang}: slug duplikat "${s}"`);
}

// Every solution must pass its own tests.
const failed = (id: string, results: TestResult[]) => {
  for (const r of results) if (!r.passed) errors.push(`latihan ${id}: solusi gagal test "${r.name}" (${r.message})`);
};
const challenges = exercises.filter((e) => e.type === "code-challenge");
for (const e of challenges) if (e.runner === "js") failed(e.id, (await gradeJs(e.solution, e.tests, nodeWorker)).results);
const dom = challenges.filter((e) => e.runner === "html");
if (dom.length) {
  const browser = await chromium.launch();
  for (const e of dom) {
    if (e.runner !== "html") continue;
    // Fresh page each time: setContent reuses window, so old __ccResults would leak into the next check.
    const page = await browser.newPage();
    await page.setContent(buildTestDoc(e.solution, e.tests));
    const results = (await page.waitForFunction(() => (window as unknown as { __ccResults?: TestResult[] }).__ccResults)).jsonValue();
    failed(e.id, (await results) as TestResult[]);
    await page.close();
  }
  await browser.close();
}

if (errors.length) {
  console.error(`content:check gagal (${errors.length} masalah):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`content:check lulus (${read("lessons.json").length} materi, ${exercises.length} latihan)`);
