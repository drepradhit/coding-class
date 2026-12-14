import { expect, test } from "@playwright/test";

test("finish a lesson and an exercise, then see XP and the next lesson on the dashboard", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
  await page.goto("/belajar/html/pengenalan/apa-itu-html");

  // Wrong answer first: hint appears.
  const quiz = page.getByRole("region", { name: "Tugas HTML" });
  await quiz.getByText("Mengatur warna dan tata letak").click();
  await quiz.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(quiz.getByText("Petunjuk", { exact: true })).toBeVisible();
  // Then the right one: +10 XP (retry).
  await quiz.getByText("Menyusun struktur dan makna isi halaman").click();
  await quiz.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(page.getByRole("status").filter({ hasText: "+10 XP" })).toBeVisible();

  // Fill-blank, first try: +20 XP.
  const blank = page.getByRole("region", { name: "Lengkapi judul paling besar" });
  await blank.getByLabel("Bagian kosong 1").fill("H1");
  await blank.getByLabel("Bagian kosong 2").fill("h1");
  await blank.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(blank.getByText("Semua bagian benar.")).toBeVisible();

  await page.getByRole("button", { name: "Selesaikan level" }).click();
  await expect(page.getByText("Level selesai", { exact: true })).toBeVisible();

  // A hard reload intentionally ends the guest session. Follow the app links.
  await page.getByRole("link", { name: "Coding Class, ke beranda" }).filter({ visible: true }).first().click();
  await expect(page.getByText(/Struktur Dokumen HTML/).first()).toBeVisible();
  await page.getByRole("link", { name: "Profil dan pengaturan" }).click();
  await expect(page.getByRole("main").getByText("40", { exact: true })).toBeVisible(); // 10 + 20 + 10
  expect(problems).toEqual([]);
});

test("DOM code challenge grades in the browser", async ({ page }) => {
  await page.goto("/latihan/html-atribut-03");
  await page.locator(".cm-content").click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type('<a href="https://id.wikipedia.org" target="_blank">Wikipedia');
  await page.getByRole("button", { name: "Cek Jawaban" }).click();
  await expect(page.getByText("4 dari 4 test lulus")).toBeVisible();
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
