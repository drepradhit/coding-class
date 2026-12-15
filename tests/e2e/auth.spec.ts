import { expect, test } from "@playwright/test";

test("registration checks email and opens the OTP step before asking for a name", async ({
  page,
}) => {
  await page.goto("/masuk");
  await expect(
    page.getByRole("heading", { name: "Masuk ke akunmu" }),
  ).toBeVisible();
  await page.getByRole("tab", { name: "Daftar" }).click();
  await expect(page.getByPlaceholder("Nama panggilanmu")).toHaveCount(0);
  const email = page.getByPlaceholder("kamu@email.com");
  await email.fill("keliru@localhost");
  await page.getByPlaceholder("Minimal 8 karakter").fill("only-for-testing");
  await page.getByRole("button", { name: "Kirim kode OTP" }).click();
  await expect(page.locator('form [role="alert"]')).toContainText(
    "Email tidak valid",
  );
  await page.route("**/api/signup-code", (r) =>
    r.fulfill({ json: { code: "SENT" } }),
  );
  await email.fill("test@example.org");
  await page.getByRole("button", { name: "Kirim kode OTP" }).click();
  await expect(page.getByPlaceholder("000000")).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Kirim ulang/ }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Ubah email" }).click();
  await expect(email).toHaveValue("test@example.org");
});
