import { expect, test } from "@playwright/test";

test("open HTML track, read a lesson, move with arrow keys and prev/next", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
  await page.goto("/belajar");
  await page.locator('a[href="/belajar/html/pengenalan/apa-itu-html"]', { hasText: "Mulai" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Apa itu HTML?" })).toBeVisible();
  await expect(page.getByText("Donat hangat setiap pagi").first()).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { level: 1, name: "Struktur dokumen HTML" })).toBeVisible();
  await page.getByRole("link", { name: /Berikutnya/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Elemen, tag, dan atribut" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  expect(problems).toEqual([]);
});
