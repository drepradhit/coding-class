import { expect, test, type Page } from "@playwright/test";

const lesson = "/belajar/mulai-ngoding/terminal-dasar/perintah-dasar";
const commands = ["pwd", "ls", "mkdir toko-kue", "cd toko-kue", "mkdir css js gambar", "touch index.html css/style.css"];

// The guided lab is the first exercise on the page.
const card = (page: Page) => page.locator('section[aria-labelledby="ex-mulai-ngoding-perintah-04"]');
async function openLab(page: Page, name = "Buka terminal") {
  await card(page).getByRole("button", { name }).click();
  await expect(page.locator("html")).toHaveAttribute("data-tool", "");
}
async function run(page: Page, command: string, label = "Ketik perintah") {
  const input = page.getByRole("textbox", { name: label });
  await input.fill(command);
  await input.press("Enter");
}
const fits = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

test.describe("wide screen", () => {
  test.skip(({ isMobile }) => isMobile, "Split screen");
  test.use({ viewport: { width: 1440, height: 900 } });

  test("the lesson stays readable beside the terminal until every step is done", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
    await page.goto(lesson);
    await openLab(page);
    const panel = page.getByRole("region", { name: /^Terminal: / });
    const edges = async () => [(await card(page).boundingBox())!, (await panel.boundingBox())!] as const;
    await expect(async () => {
      const [left, right] = await edges();
      expect(left.x + left.width).toBeLessThanOrEqual(right.x);
      expect(left.width).toBeGreaterThan(400);
    }).toPass();
    const before = (await panel.boundingBox())!.width;
    await page.getByRole("separator").press("ArrowRight");
    await expect.poll(async () => (await panel.boundingBox())!.width).toBeLessThan(before);
    expect(await fits(page)).toBe(true);
    // Arrow keys also turn lesson pages; the divider must not trigger that.
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(new RegExp(lesson + "$"));

    await run(page, commands[0]!);
    await expect(panel).toContainText("Langkah 2/6");
    await run(page, commands[1]!);
    await run(page, commands[2]!);
    await run(page, "cd toko-kuee");
    await expect(panel.getByRole("log")).toContainText("toko-kue");
    await expect(panel.getByRole("log")).toContainText("Kenapa?");

    await page.reload();
    await openLab(page);
    await expect(panel).toContainText("Langkah 4/6");
    for (const c of commands.slice(3)) await run(page, c);
    await expect(panel).toContainText("Semua langkah selesai!");
    await panel.getByRole("button", { name: "Tutup terminal" }).click();
    await expect(card(page).getByRole("button", { name: "Buka terminal" })).toBeFocused();
    expect(problems).toEqual([]);
  });

  test("works in English", async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: "cc-lang", value: "en", url: baseURL! }]);
    await page.goto(lesson);
    await openLab(page, "Open terminal");
    for (const c of commands) await run(page, c, "Type a command");
    await expect(page.getByRole("region", { name: /^Terminal: / })).toContainText("All steps done!");
  });
});

test.describe("phone", () => {
  test.skip(({ isMobile }) => !isMobile, "Full screen panel");
  test.use({ viewport: { width: 375, height: 667 } });

  test("the terminal fills the screen and Back returns to the same lesson with the work kept", async ({ page }) => {
    await page.goto(lesson);
    await openLab(page);
    const panel = page.getByRole("dialog", { name: /^Terminal: / });
    expect(await panel.boundingBox()).toEqual({ x: 0, y: 0, width: 375, height: 667 });
    expect(await fits(page)).toBe(true);
    await run(page, commands[0]!);
    await expect(panel.getByText("Langkah 2/6")).toBeInViewport();
    await expect(page.getByRole("textbox", { name: "Ketik perintah" })).toBeInViewport();
    await page.goBack();
    await expect(panel).toHaveCount(0);
    await expect(page).toHaveURL(new RegExp(lesson + "$"));
    await openLab(page);
    await expect(panel.getByText("Langkah 2/6")).toBeInViewport();
    for (const c of commands.slice(1)) await run(page, c);
    await expect(panel).toContainText("Semua langkah selesai!");
    await panel.getByRole("button", { name: "Tutup terminal" }).click();
    await expect(panel).toHaveCount(0);
    await expect(page).toHaveURL(new RegExp(lesson + "$"));
  });
});
