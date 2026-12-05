import type { SearchItem } from "@/app/search-index.json/route";

export type Result = Pick<SearchItem, "type" | "title" | "href" | "track"> & { excerpt: string };
export const GROUPS = ["Materi", "Referensi", "Latihan"] as const;

export const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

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

/** Title hits from the index first (what people usually mean), then full-text hits, without duplicates. */
export function mergeResults(index: SearchItem[], query: string, fullText: Result[], limit = 24): Result[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  const titled = searchIndex(index, query).filter((r) => words.some((w) => norm(r.title).includes(w)));
  const seen = new Set(titled.map((r) => r.href));
  return [...titled, ...fullText.filter((r) => !seen.has(r.href))].slice(0, limit);
}

const ENTITIES: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&#39;": "'" };
/** Pagefind excerpts are HTML: drop the <mark> tags and decode the basic entities. */
export const plainExcerpt = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&(lt|gt|amp|quot|#39);/g, (m) => ENTITIES[m] ?? m);
