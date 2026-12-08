import { expect, test } from "@playwright/test";

test("masuk page shows login form and a register tab with a name field", async ({ page }) => {
  await page.goto("/masuk");
  // Login heading + email/password inputs present.
  await expect(page.getByRole("heading", { level: 1, name: "Masuk ke akunmu" })).toBeVisible();
  await expect(page.getByPlaceholder("kamu@email.com")).toBeVisible();
  await expect(page.getByPlaceholder("Minimal 8 karakter")).toBeVisible();
  // No Nama field in login mode.
  await expect(page.getByPlaceholder("Nama panggilanmu")).toHaveCount(0);
  // Switch to Daftar → Nama field appears.
  await page.getByRole("tab", { name: "Daftar" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Buat akun baru" })).toBeVisible();
  await expect(page.getByPlaceholder("Nama panggilanmu")).toBeVisible();
});
