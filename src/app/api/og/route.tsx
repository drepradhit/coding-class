import { allLessons, getTrack, lessonId } from "@/lib/content";
import { ogImage } from "@/lib/og";
import { trackMeta } from "@/lib/tracks";

/** /api/og?l=<track>/<module>/<lesson>. Only known lessons render; anything else gets the generic card. */
export function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("l") ?? "";
  const l = allLessons().find((x) => lessonId(x) === id);
  if (!l) return ogImage({ kicker: "Coding Class", title: "Belajar ngoding, langsung praktik." });
  return ogImage({
    kicker: `${getTrack(l.trackSlug)?.title ?? l.trackSlug} · ${l.module}`,
    title: l.title,
    subtitle: l.description,
    pastel: trackMeta(l.trackSlug).pastel,
  });
}
