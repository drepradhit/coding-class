import type { SearchItem } from "@/app/search-index.json/route";

export type Result = Pick<SearchItem, "type" | "title" | "href" | "track"> & { excerpt: string };
export const GROUPS = ["Materi", "Referensi", "Latihan"] as const;

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

/** Every query word must appear in the title or text; title hits rank first. */
export function searchIndex(items: SearchItem[], query: string, limit = 24): Result[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return items
    .map((it) => {
      const title = norm(it.title);
      const all = `${title} ${norm(it.text)}`;
      if (!words.every((w) => all.includes(w))) return null;
      return { score: words.filter((w) => title.includes(w)).length, it };
    })
    .filter((x): x is { score: number; it: SearchItem } => !!x)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ it }) => ({ type: it.type, title: it.title, href: it.href, track: it.track, excerpt: it.text }));
}

export const openSearch = () => window.dispatchEvent(new Event("cc:search"));
