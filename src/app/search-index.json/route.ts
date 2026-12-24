import { plain } from "@/components/exercise/Rich";
import { lessonSummaries } from "@/lib/content";
import { allExercises } from "@/lib/exercises";
import { toLocale } from "@/lib/i18n/locale";
import { REF_LANGS, refEntries, type RefLang } from "@/lib/reference";

export type SearchItem = { type: "Materi" | "Referensi" | "Latihan"; title: string; href: string; text: string; track: string };

export function GET(req: Request) {
  const locale = toLocale(new URL(req.url).searchParams.get("lang"));
  const items: SearchItem[] = [
    ...lessonSummaries(locale).map((l) => ({ type: "Materi" as const, title: l.title, href: l.href, text: `${l.description} ${l.tags.join(" ")}`, track: l.track })),
    ...(Object.keys(REF_LANGS) as RefLang[]).flatMap((lang) =>
      refEntries(lang, locale).map((e) => ({ type: "Referensi" as const, title: e.name, href: `/referensi/${lang}/${e.slug}`, text: e.summary, track: REF_LANGS[lang].track })),
    ),
    ...allExercises(locale).map((e) => ({ type: "Latihan" as const, title: e.title, href: `/latihan/${e.id}`, text: plain(e.prompt), track: e.track })),
  ];
  return Response.json(items);
}
