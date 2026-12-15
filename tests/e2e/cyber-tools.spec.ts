import { readFileSync } from "node:fs";
import { test, expect, type Page, type Locator } from "@playwright/test";
import { cyber } from "../../content/exercises/cyber";
import { reference } from "../../src/lib/cyber/reference";
const click = async (root: Page | Locator, name: string) => {
  const target = root.getByRole("button", { name, exact: true });
  await target.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await target.click();
};
async function open(page: Page, source: string) {
  const e = cyber.find((item) => item.scene.source === source)!;
  await page.goto("/belajar/cyber/" + e.scene.slug);
  await expect(
    page.getByRole("button", { name: "Mulai latihan" }),
  ).toBeEnabled();
  await page.getByText(/^Eksplorasi ·/).click();
  return e.scene;
}
test.beforeEach(async ({ page, isMobile }) => {
  await page.setViewportSize({ width: isMobile ? 390 : 1440, height: 900 });
});
test("command tokens show only synthetic output and never make external requests", async ({
  page,
}) => {
  const external: string[] = [];
  page.on("request", (req) => {
    if (
      !req
        .url()
        .startsWith(process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000")
    )
      external.push(req.url());
  });
  for (const { scene: d } of cyber) {
    const rows = reference(d.source);
    if (!rows.length) continue;
    await open(page, d.source);
    const tokens = page.locator(
      "article button.font-mono, article .font-mono button",
    );
    await expect(tokens).toHaveCount(rows.flatMap((r) => r.tokens).length);
    let index = 0;
    for (const row of rows) {
      for (const [name, explanation] of row.tokens) {
        const token = tokens.nth(index++);
        await expect(token).toHaveText(name);
        await token.press("Enter");
        await expect(
          page.getByRole("status").filter({ hasText: explanation }).first(),
        ).toBeVisible();
      }
      await expect(
        page.locator("article mark").filter({ hasText: row.output }),
      ).toBeVisible();
    }
    await expect(page.locator("article iframe,article .cm-editor")).toHaveCount(
      0,
    );
  }
  expect(external).toEqual([]);
});
test("policy, risk, evidence filters and replay", async ({ page }) => {
  await open(page, "p4-l01");
  await click(page, "Dokumen B");
  await expect(
    page
      .getByRole("status")
      .filter({ hasText: "Pemilik A → Dokumen B → Ditolak" }),
  ).toBeVisible();
  await click(page.getByRole("group", { name: "Hak baca" }), "Admin berizin");
  await expect(
    page
      .getByRole("status")
      .filter({ hasText: "Admin berizin → Dokumen B → Diizinkan" }),
  ).toBeVisible();
  await open(page, "p1-l03");
  await click(page, "Sering");
  await click(page, "Dampak besar");
  await expect(
    page
      .getByRole("status")
      .filter({ hasText: "Sering → Dampak besar → Tinggi" }),
  ).toBeVisible();
  for (const [id, name] of [
    ["p3-l03", "Filter 4xx"],
    ["p3-l07", "Abaikan metadata"],
  ]) {
    await open(page, id);
    const rows = page.locator("article .font-mono[aria-live] > div");
    await expect(rows).toHaveCount(3);
    await click(page, name);
    await expect(rows).toHaveCount(1);
    await click(page, "Tampilkan semua");
    await expect(rows).toHaveCount(3);
  }
});
test("Ask GPT selects question context, omits secrets and never grants self-review mastery", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const d = await open(page, "p1-l01");
  const q = page.locator("[data-quest]");
  for (const name of [
    "Mulai latihan",
    d.options.find((o) => o.correct)!.text,
    "Periksa jawaban",
    "Lanjut ke soal 1",
    "Ketik sendiri",
  ])
    await click(q, name);
  const field = q.getByRole("textbox");
  await field.fill("hacker yang baik");
  await click(q, "Ask GPT");
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  for (const text of [d.title, d.questions[0].question, "hacker yang baik"])
    expect(prompt).toContain(text);
  await field.fill("password = demo-only");
  await click(q, "Ask GPT");
  expect(
    await page.evaluate(() => navigator.clipboard.readText()),
  ).not.toContain("demo-only");
  await field.fill("mungkin hacker baik");
  await click(q, "Nilai jawaban");
  await expect(q).toContainText("Perlu ditinjau");
  await click(q, "Tandai ditinjau · tanpa XP");
  await click(q, "Soal berikutnya");
  await expect(page.getByText("Level selesai", { exact: true })).toHaveCount(0);
  await expect(page.locator("header dl dd").nth(1)).toHaveText(/0\s*XP/);
});

test("capstone compares the original and corrected decisions", async ({
  page,
}) => {
  await open(page, "p6-l04");
  const lab = page.getByRole("group", { name: "Laporan toko simulasi" });
  await expect(lab.getByRole("status")).toContainText("1 penyimpangan");
  await click(lab, "Uji ulang");
  await expect(lab.getByRole("status")).toContainText("4 dari 4 sesuai");
  await click(lab, "Lihat hasil awal");
  await expect(lab.getByRole("status")).toContainText("1 penyimpangan");
});

test("review a prediction, correct the observation, export all six areas", async ({
  page,
}) => {
  await open(page, "p2-l01");
  const conditions = page.getByRole("group", { name: "Kondisi simulasi" });
  await expect(
    conditions.getByRole("button", { name: /Server · 200/ }),
  ).toHaveCount(1);
  await click(page, "Prediksi berikutnya");
  await click(page.getByRole("group", { name: "Prediksi" }), "Server");
  await click(page, "Buka rekaman");
  await expect(page.locator("figcaption").first()).toContainText(
    "Prediksi berbeda",
  );
  const observe = page.getByLabel("Observasi", { exact: true });
  await observe.selectOption({ label: "Server" });
  await expect(page.getByText(/Baca kembali label/)).toBeVisible();
  await observe.selectOption({ label: "Browser + HTML" });
  await click(page, "Kembali");
  const scopes = page.getByLabel(/Pilih isi catatan/);
  await scopes.selectOption("done");
  await expect(page.getByRole("button", { name: "Unduh HTML" })).toBeDisabled();
  for (const area of new Set(cyber.map((e) => e.scene.slug.split("/")[0]))) {
    await scopes.selectOption(area);
    const download = page.waitForEvent("download");
    await click(page, "Unduh HTML");
    const file = readFileSync(await (await download).path(), "utf8");
    const scenes = cyber.filter((e) => e.scene.slug.startsWith(area + "/"));
    expect(file.match(/<svg /g)).toHaveLength(
      scenes.reduce((n, e) => n + e.scene.paths.length, 0),
    );
    if (area === "web")
      expect(file).toContain(
        "Prediksi Server · Observasi Browser + HTML · Hasil simulasi Browser + HTML",
      );
  }
});

test("draft survives mode switches and a reviewed answer needs correction for XP", async ({
  page,
}) => {
  const d = await open(page, "p1-l01");
  const q = page.locator("[data-quest]");
  for (const label of [
    "Mulai latihan",
    d.options.find((o) => o.correct)!.text,
    "Periksa jawaban",
    "Lanjut ke soal 1",
    "Ketik sendiri",
  ])
    await click(q, label);
  const draft = "hacker yang baik";
  const field = q.getByRole("textbox");
  await field.fill(draft);
  await click(q, "Pakai pilihan");
  await expect(field).toHaveCount(0);
  await click(q, "Ketik sendiri");
  await expect(field).toHaveValue(draft);
  await click(q, "Nilai jawaban");
  await click(q, "Tandai ditinjau · tanpa XP");
  for (const [i, question] of d.questions.slice(1).entries()) {
    await click(q, "Soal berikutnya");
    if (i === 0) await click(q, "Pakai pilihan");
    await click(q, question.model);
  }
  await expect(q).not.toContainText("Misi selesai");
  await click(q, "Kembali ke soal yang belum tuntas");
  await click(q, "Perbaiki jawaban");
  await expect(field).toHaveValue(draft);
  await field.fill(d.questions[0].model);
  await click(q, "Nilai jawaban");
  await expect(q).toContainText("Misi selesai");
  await expect(page.getByText("Level selesai", { exact: true })).toBeVisible();
});
