import { z } from "zod";
import type { Locale } from "./i18n/locale";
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
  // English text; missing fields fall back to Indonesian.
  en: z.object({ category: z.string(), summary: z.string() }).optional(),
});
export type RefEntry = z.infer<typeof entry>;

export const REF_LANGS = {
  html: { title: "HTML", track: "html" },
  css: { title: "CSS", track: "css" },
  javascript: { title: "JavaScript", track: "javascript" },
} as const;
export type RefLang = keyof typeof REF_LANGS;

// Parsed at import: a malformed entry fails the build and content:check.
const DATA: Record<RefLang, RefEntry[]> = {
  html: z.array(entry).parse(html),
  css: z.array(entry).parse(css),
  javascript: z.array(entry).parse(javascript),
};

export const isRefLang = (l: string): l is RefLang => l in REF_LANGS;
const localize = (e: RefEntry, locale: Locale): RefEntry => (locale === "en" && e.en ? { ...e, ...e.en } : e);
export const refEntries = (lang: RefLang, locale: Locale = "id") => DATA[lang].map((e) => localize(e, locale));
export const refEntry = (lang: RefLang, slug: string, locale: Locale = "id") => refEntries(lang, locale).find((e) => e.slug === slug);

export function refByCategory(lang: RefLang, locale: Locale = "id") {
  const groups = new Map<string, RefEntry[]>();
  for (const e of refEntries(lang, locale)) groups.set(e.category, [...(groups.get(e.category) ?? []), e]);
  return [...groups];
}
