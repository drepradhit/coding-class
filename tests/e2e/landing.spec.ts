import { expect, test } from "@playwright/test";

test("every course can be picked and shows its own details", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Pilih course-mu" });
  await expect(section.getByRole("radio")).toHaveCount(24);
  await expect(section.getByRole("heading", { level: 3 })).toHaveText("Mulai Ngoding");

  await section.locator("label", { hasText: "Python" }).click();
  await expect(section.getByRole("heading", { level: 3 })).toHaveText("Python");
  await expect(section.getByText(/^[1-9]\d* level$/)).toBeVisible();
  await expect(section.getByText(/^[1-9]\d* latihan$/)).toBeVisible();
  await expect(section.getByRole("link", { name: "Lihat peta" })).toHaveAttribute("href", "/belajar/python");

  await page.keyboard.press("ArrowRight");
  await expect(section.getByRole("heading", { level: 3 })).toHaveText("C");
  await section.getByRole("link", { name: "Mulai level 1" }).click();
  await expect(page).toHaveURL(/\/belajar\/c\/.+/);
});

test("the arena marks a mission as soon as the code does it, and reset starts over", async ({ page }) => {
  await page.goto("/");
  const arena = page.getByRole("region", { name: /Arena coding/ });
  await arena.scrollIntoViewIfNeeded();
  const say = arena.getByRole("status");
  await expect(say).toContainText("Misi 1");

  const editor = arena.locator(".cm-content");
  await editor.fill("<h1>Warung Andi</h1>\n<ul><li>Nasi</li><li>Teh</li><li>Soto</li></ul>");
  await expect(say).toContainText("Misi 2");
  await arena.getByRole("tab", { name: "CSS" }).click();
  await editor.fill("h1 { color: blue; }");
  await expect(say).toContainText("Semua misi beres!");

  await arena.getByRole("button", { name: "Reset" }).click();
  await expect(say).toContainText("Misi 1");
});
