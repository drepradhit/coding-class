import { expect, test } from "@playwright/test";

test("home greets you, offers a course pick, and nav works", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { level: 1, name: "Halo, Pelajar!" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Pilih course" })).toBeVisible();
  await expect(page.getByText(/dalam 7 hari/)).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Navigasi utama" }).filter({ visible: true });
  await nav.getByRole("link", { name: "Latihan" }).first().click();
  await expect(page).toHaveURL(/\/latihan$/);
  await expect(page.getByRole("heading", { level: 1, name: "Latihan" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  expect(problems).toEqual([]);
});

test("language switch turns the UI to English and remembers it", async ({ page }) => {
  await page.goto("/dashboard");
  await page.getByRole("button", { name: "English" }).filter({ visible: true }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "Hi, Learner!" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/latihan");
  await expect(page.getByRole("heading", { level: 1, name: "Exercises" })).toBeVisible();
});
