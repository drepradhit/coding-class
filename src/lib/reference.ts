import { z } from "zod";
import css from "../../content/reference/css.json";
import html from "../../content/reference/html.json";
import javascript from "../../content/reference/javascript.json";

const entry = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  category: z.string(),
  summary: z.string(),
  syntax: z.string(),
  example: z.string(),
  runner: z.enum(["html", "js"]),
});
export type RefEntry = z.infer<typeof entry>;

export const REF_LANGS = {
  html: { title: "HTML", track: "html", blurb: "Tag HTML yang paling sering dipakai, dari struktur dokumen sampai form." },
  css: { title: "CSS", track: "css", blurb: "Properti CSS untuk teks, warna, box model, flexbox, grid, dan animasi." },
  javascript: { title: "JavaScript", track: "javascript", blurb: "Method dan fitur JavaScript untuk string, array, object, async, dan DOM." },
} as const;
export type RefLang = keyof typeof REF_LANGS;

// Parsed at import: a malformed entry fails the build and content:check.
const DATA: Record<RefLang, RefEntry[]> = {
  html: z.array(entry).parse(html),
  css: z.array(entry).parse(css),
  javascript: z.array(entry).parse(javascript),
};

export const isRefLang = (l: string): l is RefLang => l in REF_LANGS;
export const refEntries = (lang: RefLang) => DATA[lang];
export const refEntry = (lang: RefLang, slug: string) => DATA[lang].find((e) => e.slug === slug);

export function refByCategory(lang: RefLang) {
  const groups = new Map<string, RefEntry[]>();
  for (const e of DATA[lang]) groups.set(e.category, [...(groups.get(e.category) ?? []), e]);
  return [...groups];
}
