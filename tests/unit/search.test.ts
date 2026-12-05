import { searchIndex } from "@/components/search/search";

const items = [
  { type: "Referensi" as const, title: "justify-content", href: "/r/1", text: "Flexbox: posisi item", track: "css" },
  { type: "Materi" as const, title: "Flexbox Dasar", href: "/m/1", text: "display flex", track: "css" },
  { type: "Latihan" as const, title: "Heading", href: "/l/1", text: "h1", track: "html" },
];

test("matches title and text, title hits first, case-insensitive", () => {
  expect(searchIndex(items, "FLEXBOX").map((r) => r.href)).toEqual(["/m/1", "/r/1"]);
});

test("all words must match; empty query returns nothing", () => {
  expect(searchIndex(items, "flexbox posisi").map((r) => r.href)).toEqual(["/r/1"]);
  expect(searchIndex(items, "   ")).toEqual([]);
});

test("mergeResults puts title hits before full-text hits and dedupes", async () => {
  const { mergeResults, plainExcerpt } = await import("@/components/search/search");
  const fullText = [
    { type: "Materi" as const, title: "Flowchart", href: "/m/flow", track: "x", excerpt: "justify-items" },
    { type: "Referensi" as const, title: "justify-content", href: "/r/1", track: "css", excerpt: "" },
  ];
  expect(mergeResults(items, "justify", fullText).map((r) => r.href)).toEqual(["/r/1", "/m/flow"]);
  expect(plainExcerpt("&lt;style&gt; <mark>a</mark> &amp; b")).toBe("<style> a & b");
});
