import { test, expect } from "@playwright/test";
import { initialOrder } from "../../src/lib/parsons";

test.use({ reducedMotion: "reduce" });
test("move independent lines by keyboard and retry", async ({ page }) => {
  await page.goto("/latihan/typescript-interface-06");
  const shell = page.locator(
    'section[aria-labelledby="ex-typescript-interface-06"]',
  );
  const check = shell.getByRole("button", { name: "Cek Jawaban" });
  await check.click();
  const up = shell.locator('button[aria-label^="Naikkan baris"]');
  await expect(up).toHaveCount(6);
  const order = initialOrder("typescript-interface-06", ["interface", "name", "slices", "}", "const", "log"]);
  for (const [i, target] of [0, 2, 1, 3, 4, 5].entries()) {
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
  await page.goto("/latihan/javascript-promise-07");
  const shell = page.locator(
    'section[aria-labelledby="ex-javascript-promise-07"]',
  );
  const check = shell.getByRole("button", { name: "Cek Jawaban" });
  await check.click();
  await expect(shell.getByText("0 dari 3 test lulus")).toBeVisible();
  const editor = shell.locator(".cm-content");
  await editor.focus();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText(
    'const bake = async (m) => { if (m > 30) throw new Error("burnt"); return "ready"; }',
  );
  await check.click();
  await expect(shell.getByText("3 dari 3 test lulus")).toBeVisible();
});

test("Python code is graded in the browser with prepared input() answers", async ({
  page,
}) => {
  test.setTimeout(120_000); // Python itself is downloaded on the first run
  await page.goto("/latihan/python-input-07");
  const shell = page.locator('section[aria-labelledby="ex-python-input-07"]');
  const check = shell.getByRole("button", { name: "Cek Jawaban" });
  await check.click();
  await expect(shell.getByText("1 dari 3 test lulus")).toBeVisible({
    timeout: 90_000,
  });
  await shell.locator(".cm-content").focus();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText(
    'name = input()\nqty = int(input())\nprint(name + ":", qty * 4000)',
  );
  await check.click();
  await expect(shell.getByText("3 dari 3 test lulus")).toBeVisible({
    timeout: 30_000,
  });
});

test("SQL is graded in the browser, and says which row is wrong", async ({ page }) => {
  test.setTimeout(120_000); // SQLite itself is downloaded on the first run
  const answer = async (id: string, sql: string) => {
    const shell = page.locator(`section[aria-labelledby="ex-${id}"]`);
    await shell.locator(".cm-content").focus();
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.insertText(sql);
    await shell.getByRole("button", { name: "Cek Jawaban" }).click();
    return shell;
  };
  await page.goto("/latihan/sql-where-05");
  let shell = await answer("sql-where-05", "SELECT name, stock FROM products WHERE stock < 10");
  await expect(shell.getByText("1 dari 2 test lulus")).toBeVisible({ timeout: 60_000 });
  await expect(shell.getByText("Baris ini belum ada: Sate Ayam, 10")).toBeVisible();
  shell = await answer("sql-where-05", "SELECT nme FROM products");
  await expect(shell.getByText("Tidak ada kolom")).toBeVisible();
  shell = await answer("sql-where-05", "select name, stock from products where not stock > 10");
  await expect(shell.getByText("2 dari 2 test lulus")).toBeVisible();

  await page.goto("/latihan/sql-tabel-04");
  shell = await answer("sql-tabel-04", "create table suppliers (id integer primary key, name text not null, phone text);");
  await expect(shell.getByText("1 dari 1 test lulus")).toBeVisible({ timeout: 60_000 });
  await page.goto("/latihan/sql-index-05");
  shell = await answer("sql-index-05", "create index anything on orders (product_id)");
  await expect(shell.getByText("1 dari 1 test lulus")).toBeVisible({ timeout: 60_000 });
});
