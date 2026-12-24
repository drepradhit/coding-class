import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

type Lesson = { trackSlug: string; slug: string; moduleSlug: string; locale: string; title: string; exercises: string[] };
const lessons = (JSON.parse(readFileSync(".velite/lessons.json", "utf8")) as Lesson[]);

test.use({ reducedMotion: "reduce" });
test.describe.configure({ mode: "parallel" });

for (const group of new Set(lessons.map((l) => `${l.trackSlug}/${l.moduleSlug}`)))
  test(`${group} · every lesson shows its exercises without sideways scrolling`, async ({ page, context, baseURL }) => {
    if (test.info().project.name === "mobile") await page.setViewportSize({ width: 375, height: 667 });
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(String(e)));
    for (const l of lessons.filter((l) => `${l.trackSlug}/${l.moduleSlug}` === group)) {
      await context.addCookies([{ name: "cc-lang", value: l.locale, url: baseURL! }]);
      await page.goto(`/belajar/${l.trackSlug}/${l.slug}`);
      await expect(page.locator("h1")).toHaveText(l.title);
      for (const id of l.exercises) await expect(page.locator(`#ex-${id}`)).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${l.locale} ${l.slug}`).toBe(true);
    }
    expect(problems).toEqual([]);
  });
