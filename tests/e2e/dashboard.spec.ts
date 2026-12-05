import { expect, test } from "@playwright/test";

test("dashboard renders, tabs switch, nav goes to placeholder pages", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { level: 1, name: "Lanjutkan Belajar" })).toBeVisible();
  await page.getByRole("tab", { name: "Selesai" }).click();
  await expect(page.getByText("Belum ada materi yang selesai")).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Navigasi utama" }).filter({ visible: true });
  await nav.getByRole("link", { name: "Latihan" }).first().click();
  await expect(page).toHaveURL(/\/latihan$/);
  await expect(page.getByRole("heading", { level: 1, name: "Latihan" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  expect(problems).toEqual([]);
});
