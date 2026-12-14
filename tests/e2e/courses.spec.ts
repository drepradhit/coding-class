import { test, expect, type Locator } from "@playwright/test";
import { readFileSync } from "node:fs";
import { walkthrough } from "../../content/walkthroughs";
const lessons: {
  track: string;
  slug: string;
  locale: "id" | "en";
  index: number;
  ids: string[];
}[] = Object.values(
  JSON.parse(readFileSync("docs/course-qa/ledger.json", "utf8")).lessons,
);
test.use({ reducedMotion: "reduce" });
for (const row of lessons.filter((r) => r.index === 0)) {
  const key = row.track + "/" + row.slug;
  const w = walkthrough(key, row.locale);
  test(
    key + " " + row.locale,
    async ({ page, context, baseURL, isMobile }, info) => {
      await context.addCookies([
        { name: "cc-lang", value: row.locale, url: baseURL! },
      ]);
      await page.setViewportSize(
        isMobile ? { width: 390, height: 844 } : { width: 1440, height: 960 },
      );
      await page.goto("/belajar/" + key);
      const board = page.locator("[data-walk]");
      await expect(board).toContainText(w.goal);
      const mascot = page
        .locator('section[aria-labelledby^="ex-"]')
        .first()
        .locator(isMobile ? "header > span.h-14" : ":scope > div.h-28");
      // The SQL live editor mounts after hydration. Resolve the current
      // sprite each time instead of holding a disappearing server node.
      const sprite = mascot
        .locator(isMobile ? 'span[aria-hidden="true"].h-14' : "span.h-full")
        .first();
      const height = isMobile ? "56px" : "112px";
      await expect(sprite).toHaveCSS("height", height);
      async function activate(el: Locator) {
        await el.evaluate((e) =>
          e.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        if (isMobile) await el.tap();
        else {
          await el.focus();
          await expect(el).toBeFocused();
          await el.press("Enter");
        }
      }
      const next = board.locator("[data-next]");
      await activate(next);
      await expect(board.locator('[aria-current="step"]')).toContainText(
        w.action,
      );
      await activate(next);
      await expect(next).toBeDisabled();
      const practice = board.locator("[data-practice]");
      await activate(
        practice.getByRole("button", { name: w.end, exact: true }),
      );
      await expect(practice.getByRole("status")).toContainText(w.start);
      await activate(
        practice.getByRole("button", { name: w.other, exact: true }),
      );
      await expect(practice.getByRole("status")).toContainText(w.other);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      ).toBeLessThanOrEqual(1);
      await expect(sprite).toHaveCSS("height", height);
      if (process.env.COURSE_SCREENSHOTS && row.locale === "id") {
        await board
          .locator('[aria-current="step"]')
          .evaluate((el) =>
            el.scrollIntoView({ block: "center", behavior: "instant" }),
          );
        await page.screenshot({
          path:
            process.env.COURSE_SCREENSHOTS +
            "/" +
            row.track +
            "-" +
            info.project.name +
            ".jpg",
          quality: 78,
        });
      }
      await activate(board.locator("[data-reset]"));
      await expect(practice).toHaveCount(0);
    },
  );
}
test("JavaScript worker, clipboard and printable traces", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/belajar/javascript/dasar/halo-javascript");
  const board = page.locator("[data-walk]");
  await board.locator("[data-next]").click();
  await board.locator("[data-next]").click();
  await board.getByText(/Jalankan di worker/).click();
  await expect(board.locator("output")).toHaveText("Hi Bit");
  await board.getByText("Ask GPT").click();
  await expect(page.getByText("Prompt copied!").first()).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "Hi Bit",
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw Error();
        },
      },
    }),
  );
  await board.getByText("Ask GPT").click();
  await expect(
    page.getByText(/Izinkan akses papan klip/).first(),
  ).toBeVisible();
  const opened = page.waitForEvent("popup");
  await board.locator("[data-notes]").click();
  const notes = await opened;
  await expect(notes.locator("section svg")).toHaveCount(2);
  await expect(notes.locator("body")).toContainText("Hi Rio");
  expect((await notes.pdf()).length).toBeGreaterThan(1000);
});

import { initialOrder } from "../../src/lib/parsons";
test("move independent lines by keyboard and retry", async ({ page }) => {
  await page.goto("/latihan/javascript-loop-03");
  const shell = page.locator(
    'section[aria-labelledby="ex-javascript-loop-03"]',
  );
  const check = shell.getByRole("button", { name: "Cek Jawaban" });
  await check.click();
  await expect(shell.locator("[data-practice]")).toBeVisible();
  const up = shell.locator('button[aria-label^="Naikkan baris"]');
  await expect(up).toHaveCount(7);
  const order = initialOrder("javascript-loop-03", [
    "saldo",
    "cups",
    "while",
    "-=",
    "++",
    "}",
    "log",
  ]);
  for (const [i, target] of [1, 0, 2, 4, 3, 5, 6].entries()) {
    for (let j = order.indexOf(target); j > i; j--) {
      await up.nth(j).press("Enter");
      order.splice(j - 1, 0, ...order.splice(j, 1));
    }
  }
  await check.click();
  await expect(shell.getByText("Semua baris sudah urut.")).toBeVisible();
});
test("worker grades a wrong and an equivalent asynchronous answer", async ({
  page,
}) => {
  await page.goto("/latihan/javascript-asyncawait-03");
  const shell = page.locator(
    'section[aria-labelledby="ex-javascript-asyncawait-03"]',
  );
  const check = shell.getByRole("button", { name: "Cek Jawaban" });
  await check.click();
  await expect(shell.locator("[data-practice]")).toBeVisible();
  const editor = shell.locator(".cm-content");
  await editor.focus();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText(
    "const doubleAsync = n => Promise.resolve(n+n)",
  );
  await check.click();
  await expect(shell.getByText("4 dari 4 test lulus")).toBeVisible();
});
