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
  await expect(frame.contentFrame().getByRole("heading", { name: "Toko Kue Rani" })).toBeVisible();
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
  if (isMobile) await page.getByRole("tab", { name: "Hasil" }).click();
  await expect(page.getByText("Tekan Jalankan untuk melihat hasilnya.")).toBeVisible();
});


test("a React example runs in a lesson and answers clicks", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
  await page.goto("/belajar/react/pengenalan/apa-itu-react");
  await page.getByRole("button", { name: "Coba Sendiri" }).first().click();
  if (await page.getByRole("tab", { name: "Hasil" }).isVisible()) await page.getByRole("tab", { name: "Hasil" }).click();
  const frame = page.locator('iframe[title="Hasil kode"]').first().contentFrame();
  await expect(frame.getByText("Donat di keranjang: 0")).toBeVisible();
  await frame.getByRole("button", { name: "Tambah" }).click();
  await expect(frame.getByText("Donat di keranjang: 1")).toBeVisible();
  expect(problems).toEqual([]);
});

test("a React form is typed into, sent and graded", async ({ page }) => {
  await page.goto("/latihan/react-todo-app-06");
  const shell = page.locator('section[aria-labelledby="ex-react-todo-app-06"]');
  const check = shell.getByRole("button", { name: "Cek Jawaban" });
  await check.click();
  await expect(shell.getByText("0 dari 4 test lulus")).toBeVisible();
  await expect(shell.getByText("Form ini memuat ulang halaman").first()).toBeVisible();
  await shell.locator(".cm-content").focus();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText(`import { useState } from "react";
export default function App() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const send = (e) => { e.preventDefault(); const t = text.trim(); if (t) { setItems((l) => l.concat(t)); setText(""); } };
  return <form onSubmit={send}><input value={text} onChange={(e) => setText(e.target.value)} /><button>Add</button><ul>{items.map((t) => <li key={t}>{t}</li>)}</ul><p>[{text}]</p></form>;
}`);
  await check.click();
  await expect(shell.getByText("4 dari 4 test lulus")).toBeVisible();
});
