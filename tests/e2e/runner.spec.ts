import { expect, test } from "@playwright/test";

test("TryIt opens an editor and renders the result in a sandboxed iframe", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
  await page.goto("/belajar/html/pengenalan/apa-itu-html");
  await page.getByRole("button", { name: "Coba Sendiri" }).first().click();
  if (await page.getByRole("tab", { name: "Hasil" }).isVisible()) await page.getByRole("tab", { name: "Hasil" }).click();
  const frame = page.locator('iframe[title="Hasil kode"]').first();
  await expect(frame).toHaveAttribute("sandbox", /allow-scripts/);
  expect(await frame.getAttribute("sandbox")).not.toContain("allow-same-origin");
  await expect(frame.contentFrame().getByRole("heading", { name: "Halo, aku Rani!" })).toBeVisible();
  expect(problems).toEqual([]);
});

test("playground runs JS, shows console output, and shares via URL hash", async ({ page, isMobile, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/playground");
  if (isMobile) await page.getByRole("tab", { name: "Hasil" }).click();
  const frame = page.locator('iframe[title="Hasil kode"]').contentFrame();
  await expect(frame.getByRole("heading", { name: "Halo, Coding Class!" })).toBeVisible();
  await frame.getByRole("button", { name: "Sapa aku" }).click();
  await expect(page.getByRole("log")).toContainText("Disapa 1 kali");
  await page.getByRole("button", { name: "Bagikan" }).click();
  await expect(page).toHaveURL(/#code=/);
  const url = page.url();
  await page.goto("about:blank");
  await page.goto(url);
  // Shared links never auto-run.
  if (isMobile) await page.getByRole("tab", { name: "Hasil" }).click();
  await expect(page.getByText("Tekan Jalankan untuk melihat hasilnya.")).toBeVisible();
});

