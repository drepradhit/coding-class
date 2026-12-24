import { advance as canvasAdvance, newLayer, problems, PROPS, resizeText, type Check as CanvasCheck, type Frame, type Layer, type Prop } from "../src/lib/canvas/engine";
import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import { chromium } from "@playwright/test";
import { exercises } from "#exercises";
import { checkContent } from "../src/lib/content-check";
import { buildReactTestDoc, buildTestDoc, gradeJs, gradePython, gradeSql, type TestResult } from "../src/lib/grade";
import { nodePython } from "../src/lib/runners/node-python";
import { nodeSql } from "../src/lib/runners/node-sql";
import { nodeWorker } from "../src/lib/runners/node-worker";
import { reactRuntime } from "../src/lib/runners/react-runtime";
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

const dir = new URL("../content/exercises/", import.meta.url);
const paths = readdirSync(dir, { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".ts") && f !== "index.ts");
const files = paths.map((f) => basename(f, ".ts"));
// A pack is <track>.ts, or a file with any other name inside the <track>/ folder.
const index = readFileSync(new URL("index.ts", dir), "utf8");
const inFolder = paths.filter((f) => dirname(f) in TRACKS && !ids.includes(basename(f, ".ts")) && index.includes(`"./${f.slice(0, -3)}"`));
const packs = [...files.filter((f) => f in TRACKS), ...inFolder.map(dirname)];
const parts = inFolder.map((f) => basename(f, ".ts"));
for (const f of files)
  if (!packs.includes(f) && !parts.includes(f) && !ids.includes(f))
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

for (const lang of Object.keys(REF_LANGS) as RefLang[]) {
  const slugs = refEntries(lang).map((e) => e.slug);
  for (const s of new Set(slugs.filter((x, i) => slugs.indexOf(x) !== i)))
    errors.push(`referensi ${lang}: slug duplikat "${s}"`);
}

import { getExercise } from "../src/lib/exercises";
import { checkBlank } from "../src/lib/fill-blank";
import { checkOrder, initialOrder, independent } from "../src/lib/parsons";
import { prepare, run as runShell } from "../src/lib/terminal/shell";
import { advance, failing } from "../src/lib/terminal/steps";
const verify = (id: string, ok: boolean, detail: string) => {
  if (!ok) errors.push(id + " · " + detail);
};
/** Does what a careful learner does: changes only what a step asks, on a new element when it was not given. */
function solve(checks: CanvasCheck[], layers: Layer[], e: { target: Layer[]; frame: Frame }) {
  const next = layers.filter((l) => !checks.some((c) => "gone" in c && c.gone === l.id));
  const copy = (id: string, props: Prop[]) => {
    const t = e.target.find((l) => l.id === id)!;
    let i = next.findIndex((l) => l.id === id || l.id === "new-" + id);
    if (i < 0) i = next.push(newLayer(t.kind, "new-" + id, t.name, "", next, e.frame)) - 1;
    next[i] = { ...next[i]!, ...Object.fromEntries(props.map((p) => [p, t[p]])) };
    if (props.includes("size")) next[i] = resizeText(next[i]!, t.size, e.frame);
  };
  for (const c of checks) {
    if ("layer" in c) copy(c.layer, c.only ?? PROPS[e.target.find((l) => l.id === c.layer)!.kind]);
    if ("gap" in c) c.gap.forEach((id) => copy(id, ["y", "h"]));
    if ("align" in c) c.align.forEach((id) => copy(id, ["x", "w"]));
    if ("contrast" in c) copy(c.contrast, ["color", "fill"]);
    if ("bigger" in c) c.bigger.forEach((id) => copy(id, ["size"]));
  }
  return next;
}
for (const entry of exercises) {
  for (const locale of ["id", "en"] as const) {
    const e = getExercise(entry.id, locale)!;
    const key = locale + "/" + e.id;
    verify(
      key,
      !!e.en && (e.type === "terminal" || e.type === "canvas" || !!e.explain?.trim()) && !!e.hint.trim() && !!e.prompt.trim(),
      "missing copy",
    );
    if (e.type === "terminal") {
      let shell = prepare(e);
      e.steps.forEach((s, i) => {
        verify(key, failing(s.check, shell, []).length > 0, `step ${i + 1} is already solved`);
        const r = runShell(shell, s.solution);
        // A merge that is meant to stop at a conflict exits with an error, as in the real Git.
        const conflict = s.check.some((c) => "file" in c && c.has === "<<<<<<<");
        verify(key, r.ok || conflict, `step ${i + 1} solution fails: ${r.lines.map((l) => l.text).join(" ")}`);
        shell = r.shell;
        verify(key, advance(e.steps, i, shell, r.ran, r.lines.map((l) => l.text).join("\n")) === i + 1, `step ${i + 1} solution must finish exactly that step`);
        verify(key, !s.hints.some((h) => h.includes("`" + s.solution + "`")) || !s.solution.includes(" "), `step ${i + 1} hint gives the answer away`);
      });
    } else if (e.type === "canvas") {
      const ids = new Set(e.target.map((l) => l.id));
      const inside = [...e.start, ...e.target].every((l) => l.x >= 0 && l.y >= 0 && l.x + l.w <= e.frame.w && l.y + l.h <= e.frame.h);
      verify(key, inside && ids.size === e.target.length, "canvas layers must be unique and inside the frame");
      verify(key, !problems(e.steps.flatMap((s) => s.check), e.target, e.target, e.frame).length, "the example breaks its own rules");
      let layers = e.start;
      e.steps.forEach((s, i) => {
        verify(key, problems(s.check, layers, e.target, e.frame).length > 0, `step ${i + 1} is already solved`);
        layers = solve(s.check, layers, e);
        const left = problems(s.check, layers, e.target, e.frame).map((p) => p.kind);
        verify(key, canvasAdvance(e.steps, i, layers, e.target, e.frame) === i + 1, `step ${i + 1} must finish exactly that step: ${left}`);
      });
    } else if (e.type === "quiz") {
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
const HEADINGS = {
  id: ["Tujuan", "Sebelum mulai", "Kesalahan yang sering terjadi", "Ringkasan", "Latihan"],
  en: ["Goal", "Before you start", "Common mistakes", "Summary", "Exercises"],
};
for (const l of read("lessons.json")) {
  const have = l.toc.map((t: { title: string }) => t.title);
  for (const h of HEADINGS[l.locale as "id" | "en"])
    verify(l.locale + "/" + l.trackSlug + "/" + l.slug, have.includes(h), `missing heading "${h}"`);
}
/** The same answer written another way must also pass. */
function alternativeJs(source: string) {
  return source
    .replace(/^(async )?function (\w+)\(/m, (_match, asyncFlag, name) => "const " + name + " = " + (asyncFlag ?? "") + "function (")
    .replace(/^class (\w+) /, "const $1 = class $1 ")
    .replace(/^const /gm, "let ");
}
const runtime = reactRuntime();
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1024, height: 768 } }); // same size as the frame in src/lib/grade.ts
  await context.route("**/*", (route) => {
    const { pathname } = new URL(route.request().url());
    return pathname === "/react.js" ? route.fulfill({ contentType: "text/javascript", body: runtime }) : pathname === "/blank" ? route.fulfill({ contentType: "text/html", body: "" }) : route.abort();
  });
  const queue = exercises.filter((e) => e.type === "code-challenge").values();
  const work = async () => { for (const raw of queue) {
    const e = getExercise(raw.id)!;
    if (e.type !== "code-challenge") throw Error(raw.id);
    const alternative =
      e.runner === "js"
        ? alternativeJs(e.solution)
        : e.runner === "python"
          ? `${e.solution}\n# done\n`
        : e.runner === "sql"
          ? `${e.solution}\n-- done\n`
        : e.runner === "react"
          ? `${e.solution}\n// done\n`
        : e.solution
            .replace(/="([^"'<>]*)"/g, "='$1'")
            .replace(
              /<(\/?)([a-z][\w-]*)/g,
              (_, slash, tag) => "<" + slash + tag.toUpperCase(),
            );
    verify(e.id, alternative !== e.solution, "identical alternative");
    const wrong =
      e.runner === "js" ? "const incorrect = 0;" : e.runner === "python" ? "incorrect = 0" : e.runner === "sql" ? "SELECT 'incorrect'" : e.runner === "react" ? "export default function App() { return <i>incorrect</i>; }" : "<div>incorrect</div>";
    for (const [kind, code, pass] of [
      ["empty", "", false],
      ["starter", e.starter, false],
      ["wrong", wrong, false],
      ["reference", e.solution, true],
      ["retry", alternative, true],
    ] as const) {
      let results: TestResult[];
      if (e.runner === "js")
        results = (await gradeJs(code, e.tests, nodeWorker)).results;
      else if (e.runner === "python")
        results = (await gradePython(code, e.tests, undefined, undefined, [], nodePython(e.input))).results;
      else if (e.runner === "sql")
        results = (await gradeSql(code, e, undefined, undefined, nodeSql)).results;
      else {
        const page = await context.newPage();
        try {
          const built = e.runner === "react" ? await buildReactTestDoc(code, e.tests) : { doc: buildTestDoc({ html: code }, e.tests) };
          if (built.doc) {
          await page.goto("http://preview.test/blank");
          await page.setContent(built.doc);
          results = (await (
            await page.waitForFunction(
              () =>
                (window as unknown as { __ccResults?: TestResult[] })
                  .__ccResults,
              undefined,
              { timeout: 10000 },
            )
          ).jsonValue()) as TestResult[];
          } else results = built.results!;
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
  } };
  await Promise.all(Array.from({ length: 4 }, work));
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
