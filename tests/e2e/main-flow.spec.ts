import { expect, test } from "@playwright/test";

test("landing → HTML track → TryIt → exercise → progress on dashboard", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));

  await page.goto("/");
  await page.getByRole("link", { name: "Lihat semua course" }).click();
  await expect(page).toHaveURL(/\/belajar$/);
  await page.locator('a[href="/belajar/html/pengenalan/apa-itu-html"]', { hasText: "Mulai" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Apa Itu HTML?" })).toBeVisible();

  await page.getByRole("button", { name: "Coba Sendiri" }).first().click();
  await expect(page.locator(".cm-editor").first()).toBeVisible();

  const blank = page.getByRole("region", { name: "Lengkapi judul paling besar" });
  await blank.getByLabel("Bagian kosong 1").fill("h1");
  await blank.getByLabel("Bagian kosong 2").fill("h1");
  await blank.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(page.getByRole("status").filter({ hasText: "+20 XP" })).toBeVisible();

  // A hard reload intentionally ends the guest session. Follow the app links.
  await page.getByRole("link", { name: "Coding Class, ke beranda" }).filter({ visible: true }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: "Halo, Pelajar!" })).toBeVisible();
  // Home resumes the course you were in, not the first course.
  await expect(page.getByText("Apa Itu HTML?")).toBeVisible();
  await expect(page.getByRole("link", { name: "Lanjutkan" })).toHaveAttribute("href", "/belajar/html/pengenalan/apa-itu-html");
  await page.getByRole("link", { name: "Profil dan pengaturan" }).click();
  await expect(page.getByRole("main").getByText("20", { exact: true })).toBeVisible();
  expect(problems).toEqual([]);
});

test("Ctrl+K search finds a reference entry and opens it", async ({ page }) => {
  await page.goto("/dashboard");
  await page.keyboard.press("ControlOrMeta+k");
  const box = page.getByRole("combobox", { name: "Kata kunci" });
  await box.fill("justify");
  await expect(page.getByRole("option").first()).toContainText("justify-content");
  await box.press("Enter");
  await expect(page).toHaveURL(/\/referensi\/css\/justify-content/);
  await expect(page.getByRole("heading", { level: 1, name: "justify-content" })).toBeVisible();
});
