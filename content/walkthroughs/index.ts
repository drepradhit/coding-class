import { practiceExample } from "./practice";
import c from "./c.json";
import cpp from "./cpp.json";
import csharp from "./csharp.json";
import dart from "./dart.json";
import go from "./go.json";
import java from "./java.json";
import kotlin from "./kotlin.json";
import rust from "./rust.json";
import swift from "./swift.json";
import python from "./python.json";
import dsa from "./dsa.json";
import sql from "./sql.json";
import git from "./git.json";
import mulaingoding from "./mulai-ngoding.json";
import node from "./node.json";
import php from "./php.json";
import laravel from "./laravel.json";
import javascript from "./javascript.json";
import typescript from "./typescript.json";
import react from "./react.json";
import html from "./html.json";
import css from "./css.json";
import uiux from "./uiux.json";
const packs: Record<string, Entry>[] = [
  c,
  cpp,
  csharp,
  dart,
  go,
  java,
  kotlin,
  rust,
  swift,
  python,
  dsa,
  sql,
  git,
  mulaingoding,
  node,
  php,
  laravel,
  javascript,
  typescript,
  react,
  html,
  css,
  uiux,
];
import type { Walk } from "../../src/lib/learning";
import type { Locale } from "../../src/lib/i18n/locale";
type Copy = Pick<Walk, "title" | "goal" | "recap"> & Partial<Walk>;
type Entry = Omit<Walk, "title" | "goal" | "recap"> & {
  ids: string[];
  extra?: string[];
  id: Copy;
  en: Copy;
};
const byKey = new Map<string, Entry>();
for (const pack of packs)
  for (const [slug, row] of Object.entries(pack)) {
    for (const key of [slug, ...row.ids, ...(row.extra ?? [])]) {
      if (byKey.has(key)) throw new Error("Duplicate walkthrough " + key);
      byKey.set(key, row);
    }
  }
export function walkthrough(key: string, locale: Locale): Walk {
  const item = byKey.get(key);
  if (!item) throw new Error("Missing walkthrough " + key);
  const { track, start, action, end, variant, other, preview } = item;
  return {
    track,
    start,
    action,
    end,
    variant,
    other,
    preview,
    ...item[locale],
    ...practiceExample(key, locale),
  };
}
