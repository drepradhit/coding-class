import { expect, test } from "@playwright/test";

test("the landing animation collects all logos and loops without input", async ({ page }) => {
  await page.goto("/");
  const pause = page.getByRole("button", { name: "Jeda animasi" });
  await pause.scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: /Jalan ke kiri|Jalan ke kanan|Loncat/ })).toHaveCount(0);
  // The last logo is about ten seconds into the level.
  await expect(page.getByText("Logo 5/5")).toBeVisible({ timeout: 25_000 });
  await expect(page.getByText("Logo 0/5")).toBeVisible();
  await expect(page.getByText("Logo 1/5")).toBeVisible();

  await pause.click();
  const resume = page.getByRole("button", { name: "Lanjutkan animasi" });
  await expect(resume).toBeVisible();
  await page.clock.install();
  await page.clock.runFor(2000);
  await expect(page.getByText("Logo 1/5")).toBeVisible();
  await resume.click();
  await expect(page.getByText("Logo 2/5")).toBeVisible();
});

test("reduced motion keeps the landing scene still and arrow keys stay available", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  const counter = page.getByText("Logo 0/5");
  await counter.scrollIntoViewIfNeeded();
  await page.clock.runFor(2000);
  await expect(counter).toBeVisible();
  await expect(page.getByRole("button", { name: "Jeda animasi" })).toBeHidden();
  const keysFree = await page.evaluate(() =>
    ["ArrowLeft", "ArrowRight", "ArrowUp", " "].every((key) =>
      window.dispatchEvent(new KeyboardEvent("keydown", { key, cancelable: true })),
    ),
  );
  expect(keysFree).toBe(true);
});
