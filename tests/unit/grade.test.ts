import { JSDOM } from "jsdom";
import { buildTestDoc, gradeJs } from "@/lib/grade";
import { nodeWorker } from "@/lib/runners/node-worker";

const tests = [
  { name: "jumlah([1,2,3]) = 6", call: "jumlah([1,2,3])", expect: 6 },
  { name: "array kosong = 0", call: "jumlah([])", expect: 0 },
  { name: "angka negatif", call: "jumlah([-1, 1])", expect: 0 },
];

test("gradeJs passes a correct solution", async () => {
  const r = await gradeJs("function jumlah(a){ return a.reduce((x,y)=>x+y,0) }", tests, nodeWorker);
  expect(r.results.every((t) => t.passed)).toBe(true);
});

test("gradeJs explains expected vs received and survives syntax errors", async () => {
  const r = await gradeJs("function jumlah(a){ return 5 }", tests, nodeWorker);
  expect(r.results[0]).toMatchObject({ passed: false, message: "Diharapkan 6, didapat 5" });
  const bad = await gradeJs("function jumlah(a){ return", tests, nodeWorker);
  expect(bad.results.every((t) => !t.passed)).toBe(true);
  expect(bad.logs.at(-1)?.text).toMatch(/SyntaxError/);
});

test("DOM test document reports results for exists, count, text and attr", async () => {
  const doc = buildTestDoc('<nav><a href="/">Beranda</a><a href="/menu">Menu</a></nav>', [
    { name: "ada nav", dom: { selector: "nav", exists: true } },
    { name: "dua link", dom: { selector: "a", count: 2 } },
    { name: "teks link", dom: { selector: "a", text: "Beranda" } },
    { name: "href", dom: { selector: "a", attr: { href: "/" } } },
    { name: "tidak ada footer", dom: { selector: "footer", exists: true } },
  ]);
  const dom = new JSDOM(doc, { runScripts: "dangerously" });
  await new Promise((r) => setTimeout(r, 100));
  const results = (dom.window as unknown as { __ccResults: { passed: boolean }[] }).__ccResults;
  expect(results.map((r) => r.passed)).toEqual([true, true, true, true, false]);
});
