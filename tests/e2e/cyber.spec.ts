import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { cyber } from "../../content/exercises/cyber";

type Lesson = { trackSlug: string; slug: string; moduleSlug: string; locale: string; title: string; exercises: string[] };
const lessons = (JSON.parse(readFileSync(".velite/lessons.json", "utf8")) as Lesson[]).filter((l) => l.trackSlug === "cyber");
const modules = [...new Set(lessons.map((l) => l.moduleSlug))];
const fits = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

test.use({ reducedMotion: "reduce" });
test.describe.configure({ mode: "parallel" });

for (const area of modules) {
  test(`${area} · the last lab and its quiz can be finished, then the boss opens`, async ({ page }) => {
    const { slug, exercises } = lessons.filter((l) => l.moduleSlug === area && l.locale === "id").at(-1)!;
    const lab = cyber.find((e) => e.id === exercises[0])!;
    const quiz = cyber.find((e) => e.id === exercises[1])!;
    if (lab.type !== "terminal" || quiz.type !== "quiz") throw new Error(`${slug} needs a lab, then a quiz`);
    await page.goto(`/belajar/cyber/${slug}`);
    await page.locator(`section[aria-labelledby="ex-${lab.id}"]`).getByRole("button", { name: "Buka terminal" }).click();
    const input = page.getByRole("textbox", { name: "Ketik perintah" });
    for (const s of lab.steps) {
      await input.fill(s.solution);
      await input.press("Enter");
    }
    await expect(page.getByText("Semua langkah selesai!").first()).toBeVisible();
    await page.getByLabel("Tutup terminal", { exact: true }).click();
    const card = page.locator(`section[aria-labelledby="ex-${quiz.id}"]`);
    await card.getByText(quiz.options.find((o) => o.correct)!.text.replaceAll("`", ""), { exact: true }).click();
    await card.getByRole("button", { name: "Cek jawaban", exact: false }).click();
    await expect(page.getByText("Level selesai", { exact: false }).first()).toBeVisible();
    await page.goto(`/belajar/cyber/boss/${area}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("Area ini belum punya soal untuk boss.")).toHaveCount(0);
    expect(await fits(page)).toBe(true);
  });
}
