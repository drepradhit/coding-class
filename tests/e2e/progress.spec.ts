import { expect, test } from "@playwright/test";

test("finish a lesson and an exercise, then see XP and the next lesson on the dashboard", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
  await page.goto("/belajar/html/pengenalan/apa-itu-html");

  const quiz = page.getByRole("region", { name: "Tugas HTML" });
  await quiz.getByText("File-nya belum disimpan").click();
  await quiz.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(quiz.getByText("Petunjuk", { exact: true })).toBeVisible();
  await quiz.getByText("HTML hanya memberi arti").click();
  await quiz.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(page.getByRole("status").filter({ hasText: "+10 XP" })).toBeVisible();

  await page.getByRole("button", { name: "Selesaikan level" }).click();
  await expect(page.getByText("Level selesai", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Coding Class, ke beranda" }).filter({ visible: true }).first().click();
  await expect(page.getByText(/Struktur dokumen HTML/).first()).toBeVisible();
  await page.getByRole("link", { name: "Profil dan pengaturan" }).click();
  await expect(page.getByRole("main").getByText("20", { exact: true })).toBeVisible();
  expect(problems).toEqual([]);
});

test("a fill-in accepts an HTML name in capitals", async ({ page }) => {
  await page.goto("/latihan/html-atribut-05");
  const blank = page.getByRole("region", { name: "Isi bagian link" });
  await blank.getByLabel("Bagian kosong 1").fill("A");
  await blank.getByLabel("Bagian kosong 2").fill("href");
  await blank.getByLabel("Bagian kosong 3").fill("a");
  await blank.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(blank.getByText("Semua bagian benar.")).toBeVisible();
});

test("DOM code challenge grades in the browser", async ({ page }) => {
  await page.goto("/latihan/html-atribut-07");
  await page.locator(".cm-content").click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type('<a href="https://github.com" title="Info GitHub">GitHub');
  await page.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(page.getByText("3 dari 3 test lulus")).toBeVisible();
});

test("a guest visit updates resume without overwriting legacy saved progress", async ({ page }) => {
  await page.goto("/dashboard");
  await page.evaluate(() =>
    localStorage.setItem(
      "cc-progress-v1",
      JSON.stringify({ state: { completedLessons: {}, exercises: {}, lastVisited: null, bookmarks: [], xp: 120, streak: { current: 0, best: 0, lastActiveDate: "" }, badges: [], displayName: "Andre" }, version: 1 }),
    ),
  );
  await page.goto("/belajar/mulai-ngoding/kenalan-dunia-coding/apa-itu-programming");
  await expect(page.getByRole("heading", { level: 1, name: "Apa Itu Programming?" })).toBeVisible();
  await page.getByRole("link", { name: "Coding Class, ke beranda" }).filter({ visible: true }).first().click();
  await expect(page.getByRole("link", { name: "Lanjutkan" })).toHaveAttribute("href", "/belajar/mulai-ngoding/kenalan-dunia-coding/apa-itu-programming");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("cc-progress-v1")!).state.xp)).toBe(120);
});
