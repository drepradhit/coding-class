import { expect, test } from "@playwright/test";

test("two examples play in order, pause freezes the scene, replay starts at the selected input", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/belajar/python/pengenalan/halo-python");
  const walk = page.locator("[data-walk]");
  const stage = walk.locator("[data-stage]");
  await stage.evaluate((node) => node.scrollIntoView({ block: "center" }));
  await expect(walk.locator('[aria-current="step"]')).toHaveText(
    'print("Hi", name)',
  );
  await walk.locator("[data-play]").click();
  const snapshot = await stage.innerHTML();
  await page.waitForTimeout(450);
  expect(await stage.innerHTML()).toBe(snapshot);
  await walk.locator("[data-play]").click();
  await expect(walk.locator('[aria-current="step"]')).toHaveText("Hi Bit");
  await expect(walk.locator('[aria-current="step"]')).toHaveText('name = "Jo"');
  const summary = walk.locator("[data-comparison]");
  await expect(summary).toContainText("Hi Jo", { timeout: 24000 });
  await expect(summary).toContainText("Hi Bit");
  await summary.getByRole("button").last().click();
  await expect(walk.locator('[aria-current="step"]')).toHaveText('name = "Jo"');
  expect(errors).toEqual([]);
});
