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

  test("exercises arrive in batches", async ({ page }) => {
    await page.goto("/latihan");
    await expect(page.getByRole("article")).toHaveCount(24);
    await page.getByRole("button", { name: "Tampilkan 24 lagi" }).tap();
    await expect(page.getByRole("article")).toHaveCount(48);
    await page.getByRole("combobox", { name: "Jalur" }).selectOption("html");
    await expect(page.getByRole("article")).toHaveCount(24);
  });

  test("a lesson leaves the screen to the text and is easy to tap", async ({ page }) => {
    await page.goto("/belajar/python/perulangan/break-dan-continue");
    await expectPageFits(page);
    await page.getByRole("heading", { name: "Kesalahan yang sering terjadi" }).scrollIntoViewIfNeeded();
    await expect(page.getByRole("link", { name: /Peta/ })).toBeInViewport();
    await expect(page.locator("[data-topbar]")).not.toBeInViewport();
    // A wide table becomes cards: each cell sits under the one before it.
    const cells = page.locator("table.stack tbody tr").first().locator("td");
    const [first, second] = [await cells.nth(0).boundingBox(), await cells.nth(1).boundingBox()];
    expect(second!.y).toBeGreaterThanOrEqual(first!.y + first!.height - 1);
    const up = await page.getByRole("button", { name: /^Naikkan baris/ }).first().boundingBox();
    expect(up!.height).toBeGreaterThanOrEqual(44);
  });

  test("fields are large enough that an iPhone does not zoom in", async ({ page }) => {
    for (const path of ["/pengaturan", "/playground", "/belajar/html/form/dasar-form"]) {
      await page.goto(path);
      await page.locator("input, .cm-content").first().waitFor();
      const sizes = await page
        .locator("input:not([type=checkbox], [type=radio], [type=range], [type=color]), textarea, .cm-content")
        .evaluateAll((all) => all.map((el) => parseFloat(getComputedStyle(el).fontSize)));
      expect(Math.min(...sizes), path).toBeGreaterThanOrEqual(16);
    }
  });

  test("the arena shows the result next to the code", async ({ page }) => {
    await page.goto("/");
    const arena = page.getByRole("region", { name: /Arena coding/ });
    await arena.scrollIntoViewIfNeeded();
    await expect(arena.locator(".cm-content")).toBeVisible();
    await expect(arena.locator("iframe")).toBeVisible();
    await expectPageFits(page);
  });
});
