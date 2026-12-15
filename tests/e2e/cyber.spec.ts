import { test, expect, type Page, type Locator } from "@playwright/test";
import { readFileSync, mkdirSync } from "node:fs";
import { practice } from "../../content/cyber/practice";
import { cyber, examFor } from "../../content/exercises/cyber";
const button = (p: Page | Locator, name: string) =>
  p.getByRole("button", { name, exact: true });
const widths = { desktop: 1440, mobile: 390 };
const areaNames = [...new Set(cyber.map((e) => e.scene.slug.split("/")[0]))];
test.use({ reducedMotion: "reduce" });
test.beforeEach(async ({ page }, info) => {
  await page.setViewportSize({
    width: widths[info.project.name as keyof typeof widths],
    height: 900,
  });
});
test.describe.configure({ mode: "parallel" });
const fits = async (p: Page) =>
  expect(
    await p.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(0);

for (const { scene: d } of cyber) {
  test("Guided " + d.source, async ({ page }) => {
    await page.goto("/belajar/cyber/" + d.slug);
    const quest = page.locator("[data-quest]");
    await expect(button(quest, "Mulai latihan")).toBeEnabled();
    await button(page, "Ke latihan ↓").click();
    await expect(button(quest, "Mulai latihan")).toBeInViewport();
    for (const label of [
      "Mulai latihan",
      d.options.find((o) => o.correct)!.text,
      "Periksa jawaban",
      "Lanjut ke soal 1",
    ])
      await button(quest, label).click();
    expect(practice[d.source]).toHaveLength(d.questions.length);
    for (const [i, q] of d.questions.entries()) {
      const [wrong, clue] = practice[d.source][i];
      await expect(quest.getByRole("textbox")).toHaveCount(0);
      await button(quest, wrong).click();
      await expect(quest).toContainText(clue);
      await expect(button(quest, "Soal berikutnya")).toHaveCount(0);
      await expect(quest).not.toContainText("Misi selesai");
      await button(quest, q.model).click();
      await expect(quest).toContainText("Tepat");
      await fits(page);
      if (i + 1 < d.questions.length)
        await button(quest, "Soal berikutnya").click();
    }
    await expect(quest).toContainText("Misi selesai");
    await expect(
      page.getByText("Level selesai", { exact: true }),
    ).toBeVisible();
  });
  test(d.source + " · " + d.title, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const quest = page.locator("[data-quest]");
    await page.goto("/belajar/cyber/" + d.slug);
    await expect(button(quest, "Mulai latihan")).toBeEnabled();
    await fits(page);
    await expect(
      page.getByRole("heading", { level: 1, name: d.title }),
    ).toBeVisible();
    await expect(button(page, "Selesaikan level")).toHaveCount(0);
    const avatar = page.locator("[data-avatar]");
    const bounds = await avatar.boundingBox();
    await avatar.evaluate((node) => node.scrollIntoView({ block: "center" }));
    await avatar.hover();
    expect((await avatar.boundingBox())?.height).toBe(bounds?.height);
    await page.getByText(/^Eksplorasi ·/).press("Enter");
    const panel = page.getByRole("group", { name: "Kondisi simulasi" });
    for (const [i, path] of d.paths.entries()) {
      await panel.getByRole("button").nth(i).press("Enter");
      if (i) {
        await expect(button(page, "Buka rekaman")).toBeDisabled();
        await button(
          page.getByRole("group", { name: "Prediksi" }),
          path[2],
        ).press("Enter");
        await button(page, "Buka rekaman").press("Enter");
        await page
          .getByLabel("Observasi", { exact: true })
          .selectOption({ label: path[2] });
        await expect(page.getByText(/Observasi sesuai/)).toBeVisible();
        await expect(
          page.locator("figcaption").filter({ hasText: "Prediksi cocok" }),
        ).toBeVisible();
      }
      await expect(
        page.getByRole("img", { name: path.join(" → "), exact: true }),
      ).toBeVisible();
    }
    await button(page, "Ulangi diagram").press("Enter");
    if (d.source.endsWith("l01")) {
      const dir = process.env.CYBER_SCREENSHOTS ?? "test-results/cyber";
      mkdirSync(dir, { recursive: true });
      await page.evaluate(() =>
        document
          .querySelector("[data-avatar]")
          ?.scrollIntoView({ block: "center" }),
      );
      await page.screenshot({
        path: dir + "/" + info.project.name + "-" + d.source + ".png",
      });
    }
    const choose = (correct: boolean) =>
      button(quest, d.options.find((o) => o.correct === correct)!.text);
    await expect(choose(false)).toHaveCount(0);
    await button(quest, "Mulai latihan").press("Enter");
    const check = button(quest, "Periksa jawaban");
    await expect(check).toBeDisabled();
    await choose(false).press("Space");
    await expect(choose(false)).toHaveAttribute("aria-pressed", "true");
    await check.press("Enter");
    await expect(quest.getByRole("status")).toContainText("Belum tepat");
    await button(quest, "Coba lagi").press("Enter");
    await expect(check).toBeDisabled();
    await choose(true).press("Enter");
    await check.press("Enter");
    await expect(quest.getByRole("status")).toContainText("Benar");
    await button(quest, "Ulangi misi").press("Enter");
    await expect(choose(true)).toHaveCount(0);
    await page.reload();
    await expect(button(quest, "Mulai latihan")).toBeEnabled();
    await button(quest, "Mulai latihan").press("Enter");
    await choose(true).press("Enter");
    await check.press("Enter");
    await button(quest, "Lanjut ke soal 1").press("Enter");
    for (const [i, q] of d.questions.entries()) {
      if (!i) await button(quest, "Ketik sendiri").press("Enter");
      const field = quest.getByRole("textbox");
      await expect(field).toHaveAccessibleName(q.question);
      await expect(
        quest.getByText("Contoh jawaban", { exact: false }),
      ).toHaveCount(0);
      {
        await field.fill("asal");
        await button(quest, "Nilai jawaban").press("Enter");
        await expect(quest).toContainText("0 / 2");
        await button(quest, "Perbaiki jawaban").press("Enter");
        await expect(field).toHaveValue("asal");
      }
      await field.fill(q.model);
      await button(quest, "Nilai jawaban").press("Enter");
      await expect(quest).toContainText("2 / 2");
      if (i < d.questions.length - 1)
        await button(quest, "Soal berikutnya").press("Enter");
    }
    await expect(quest).toContainText("Misi selesai");
    await expect(
      page.getByText("Level selesai", { exact: true }),
    ).toBeVisible();
    const area = d.slug.split("/")[0];
    const next =
      cyber[cyber.findIndex((e) => e.scene.source === d.source) + 1]?.scene;
    await expect(
      page.getByRole("link", { name: /Level berikutnya/ }),
    ).toHaveAttribute(
      "href",
      "/belajar/cyber/" +
        (next?.slug.startsWith(area + "/") ? next.slug : "boss/" + area),
    );
    if (d.source.endsWith("l01")) {
      await page.getByLabel(/Pilih isi catatan/).selectOption("done");
      const download = page.waitForEvent("download");
      await button(page, "Unduh HTML").press("Enter");
      const html = readFileSync(await (await download).path(), "utf8");
      expect(html.match(/<article>/g)).toHaveLength(1);
      expect(html).toContain(d.questions[0].model);
      expect(html).not.toContain(" — asal");
    }
    await fits(page);
    expect(errors).toEqual([]);
  });
}
for (const area of areaNames)
  test("boss " + area, async ({ page }) => {
    await page.goto("/belajar/cyber/boss/" + area);
    const items = examFor(area);
    const fields = page.getByRole("textbox");
    await expect(fields).toHaveCount(items.length);
    await expect(button(page, "Kumpulkan ujian")).toBeDisabled();
    await expect(page.getByText(/Contoh jawaban/)).toHaveCount(0);
    for (const field of await fields.all()) await field.fill("asal");
    await button(page, "Kumpulkan ujian").press("Enter");
    await expect(
      page.getByText(/Ulangi konsep yang belum tepat/),
    ).toBeVisible();
    await button(page, "Perbaiki jawaban").press("Enter");
    for (const [i, item] of items.entries())
      await fields.nth(i).fill(item.model);
    await button(page, "Kumpulkan ujian").press("Enter");
    await expect(page.getByText(/Bos dikalahkan.*100%.*50 XP/)).toBeVisible();
    await fits(page);
    const next = areaNames[areaNames.indexOf(area) + 1];
    const target = cyber.find((e) => e.scene.slug.startsWith(next + "/"));
    await expect(
      page
        .getByRole("link", {
          name: target ? "Area berikutnya" : "Kembali ke peta",
          exact: true,
        })
        .last(),
    ).toHaveAttribute(
      "href",
      "/belajar/cyber" + (target ? "/" + target.scene.slug : ""),
    );
    await button(page, "Ulangi ujian").press("Enter");
    for (const [i, item] of items.entries())
      await fields.nth(i).fill(item.model);
    await button(page, "Kumpulkan ujian").press("Enter");
    await expect(page.getByText(/Bos dikalahkan.*100%.*\+0 XP/)).toBeVisible();
  });
test("catalog, translation fallback, clipboard, HTML, PDF and Markdown", async ({
  page,
  context,
}) => {
  const title = "Pentest Web Aplication";
  async function checkCategory() {
    await page.goto("/belajar");
    const card = page.locator('[data-world="cyber"]');
    await expect(card).toHaveCount(1);
    await expect(
      page.locator('section[aria-labelledby="cat-basics"]'),
    ).not.toContainText(title);
    const section = page.getByRole("region", { name: /^Cyber / });
    const link = section.getByRole("link", { name: title, exact: true });
    await expect(link).toHaveAttribute("href", "/belajar/cyber");
    await fits(page);
  }
  await checkCategory();
  await context.addCookies([
    {
      name: "cc-lang",
      value: "en",
      url: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    },
  ]);
  await checkCategory();
  await page.locator('[data-world="cyber"] h3 a').click();
  await expect(page).toHaveURL(/\/belajar\/cyber$/);
  await expect(page.locator("h1")).toContainText(title);
  await expect(page.locator('a[href^="/belajar/cyber/boss/"]')).toHaveCount(6);
  await fits(page);
  await page.goto("/belajar/cyber/foundation/p1-l01");
  await expect(page.getByText(/Indonesian/).first()).toBeVisible();
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await button(page, "Ask GPT").first().press("Enter");
  await expect(page.getByText("Prompt copied!")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "White hat",
  );
  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: () => Promise.reject(new Error("blocked")),
    });
  });
  await button(page, "Ask GPT").first().press("Enter");
  await expect(page.getByText(/Gagal menyalin/)).toBeVisible();
  for (const name of ["Unduh HTML", "Markdown"]) {
    const event = page.waitForEvent("download");
    await button(page, name).press("Enter");
    const file = readFileSync(await (await event).path(), "utf8");
    expect(file).toContain(title);
    expect(file).toContain("White hat → Lab berizin");
    expect(file).toContain("Keluaran simulasi");
    if (name.includes("HTML")) expect(file).toContain("<svg");
  }
  await button(page, "Salin HTML").press("Enter");
  await expect(page.getByText("Catatan HTML disalin.")).toBeVisible();
  const popup = page.waitForEvent("popup");
  await button(page, "Cetak / PDF").press("Enter");
  const win = await popup;
  await expect(win.locator("article")).toHaveCount(11);
  await expect(win.locator("svg").first()).toBeVisible();
  await fits(win);
  expect((await win.pdf()).length).toBeGreaterThan(10000);
});
