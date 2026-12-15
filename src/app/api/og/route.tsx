import { allLessons, getTrack, lessonId } from "@/lib/content";
import { ogImage } from "@/lib/og";
import { trackMeta } from "@/lib/tracks";

export function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("l") ?? "";
  const l = allLessons().find((x) => lessonId(x) === id);
  if (!l) return ogImage({ kicker: "Coding Class", title: "Belajar ngoding, langsung praktik." });
  return ogImage({
    kicker: `${getTrack(l.trackSlug)?.title ?? l.trackSlug} · ${l.module}`,
    title: l.title,
    subtitle: l.description,
    tone: trackMeta(l.trackSlug).tone,
  });
}
