import type { MetadataRoute } from "next";
import { allTracks, lessonSummaries } from "@/lib/content";
import { allExercises } from "@/lib/exercises";
import { REF_LANGS, refEntries, type RefLang } from "@/lib/reference";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string, lastModified?: string): MetadataRoute.Sitemap[number] => ({ url: `${SITE_URL}${path}`, ...(lastModified && { lastModified }) });
  return [
    ...["/", "/belajar", "/latihan", "/playground", "/referensi"].map((p) => url(p)),
    ...allTracks().map((t) => url(`/belajar/${t.slug}`)),
    ...lessonSummaries().map((l) => url(l.href, l.updatedAt)),
    ...allExercises().map((e) => url(`/latihan/${e.id}`)),
    ...(Object.keys(REF_LANGS) as RefLang[]).flatMap((lang) => [url(`/referensi/${lang}`), ...refEntries(lang).map((e) => url(`/referensi/${lang}/${e.slug}`))]),
  ];
}
