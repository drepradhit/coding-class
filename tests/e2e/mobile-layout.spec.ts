import { expect, test, type Page } from "@playwright/test";

async function expectPageFits(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    ),
  ).toBeLessThanOrEqual(0);
}

test.describe("Narrow screens", () => {
  test.use({ viewport: { width: 320, height: 640 }, hasTouch: true });
  test.skip(({ isMobile }) => !isMobile, "Mobile controls");

  test("menu, search and course picker work with touch", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("link", { name: "Masuk", exact: true }),
    ).toBeInViewport();
    await expectPageFits(page);
    await page.getByRole("button", { name: "Menu", exact: true }).tap();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("link", { name: "Jalur Belajar" }).tap();
    await expect(page).toHaveURL(/\/belajar$/);
    await expect(dialog).toHaveCount(0);
    await expectPageFits(page);
    await page.getByRole("button", { name: /Cari \(/ }).tap();
    await expect(dialog.getByRole("combobox")).toBeVisible();
    await dialog.getByRole("button", { name: "Tutup" }).tap();
    await page.getByRole("button", { name: "Pilih acak" }).tap();
    await expect(dialog).toBeVisible();
    await expectPageFits(page);
    await dialog.getByRole("button", { name: "Tutup" }).tap();
    await expect(dialog).toHaveCount(0);
    await page.getByRole("button", { name: "Menu", exact: true }).tap();
    await dialog.getByRole("link", { name: "Roadmap Karier" }).tap();
    await expect(page).toHaveURL(/\/roadmap$/);
    await expect(dialog).toHaveCount(0);
  });

  test("filters leave results visible and preserve selections across layout changes", async ({
    page,
  }) => {
    await page.goto("/latihan");
    await page.getByRole("combobox", { name: "Jalur" }).selectOption("html");
    await page.getByRole("combobox", { name: "Tipe" }).selectOption("quiz");
    const first = page.getByRole("article").first();
    await expect(first).toBeInViewport();
    await expect(first).toContainText("HTML");
    await expect(first).toContainText("Kuis");
    await expectPageFits(page);
    await page.getByRole("combobox", { name: "Status" }).selectOption("lulus");
    await expect(first).toHaveCount(0);
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(
      page.getByRole("button", { name: "HTML", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await expectPageFits(page);
  });
});
