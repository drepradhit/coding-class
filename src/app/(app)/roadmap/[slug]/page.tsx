import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  RoadmapJourney,
  type StopView,
} from "@/components/roadmap/RoadmapJourney";
import { Skeleton } from "@/components/ui/Skeleton";
import { getTrack, lessonId, lessonUrl, trackLessons } from "@/lib/content";
import type { Locale } from "@/lib/i18n/locale";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { getRoadmap, ROADMAPS, route, t, type Stop } from "@/lib/roadmaps";
import { trackMeta } from "@/lib/tracks";

export function generateStaticParams() {
  return ROADMAPS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/roadmap/[slug]">): Promise<Metadata> {
  const r = getRoadmap((await params).slug);
  const locale = await getLocale();
  return r
    ? { title: t(r.title, locale), description: t(r.tagline, locale) }
    : {};
}

function view(s: Stop, locale: Locale, branch: boolean): StopView {
  return {
    track: s.track,
    title: trackMeta(s.track, locale).title,
    say: s.say
      ? t(s.say, locale)
      : (getTrack(s.track, locale)?.description ?? ""),
    href: `/belajar/${s.track}`,
    lessonIds: trackLessons(s.track, locale).map(lessonId),
    lessonHrefs: trackLessons(s.track, locale).map(lessonUrl),
    branch,
  };
}

export default async function RoadmapPage({
  params,
}: PageProps<"/roadmap/[slug]">) {
  const r = getRoadmap((await params).slug);
  if (!r) notFound();
  const locale = await getLocale();
  const m = await getMessages();
  const branches = r.choice?.branches ?? [];
  const road = (id?: string) => {
    const picked = new Set(
      branches.find((b) => b.id === id)?.stops.map((s) => s.track),
    );
    return route(r, id).map((s) => view(s, locale, picked.has(s.track)));
  };
  const routes = branches.length
    ? Object.fromEntries(branches.map((b) => [b.id, road(b.id)]))
    : { main: road() };

  return (
    <div className="flex flex-col gap-4">
      <Link
        href="/roadmap"
        className="w-fit font-pixel text-body-lg hover:underline"
      >
        ← {m.roadmap.title}
      </Link>
      <h1 className="text-h1">{t(r.title, locale)}</h1>
      <p className="max-w-[60ch] text-secondary">{t(r.tagline, locale)}</p>
      {/* Suspense: the journey reads ?dari= to replay the walk from a course you just finished. */}
      <Suspense fallback={<Skeleton className="h-[480px] w-full" />}>
        <RoadmapJourney
          slug={r.slug}
          title={t(r.title, locale)}
          question={r.choice && t(r.choice.question, locale)}
          branches={branches.map((b) => ({
            id: b.id,
            title: t(b.title, locale),
            blurb: t(b.blurb, locale),
            tracks: b.stops.map((s) => s.track),
          }))}
          routes={routes}
          optional={r.optional.map((s) => view(s, locale, false))}
        />
      </Suspense>
    </div>
  );
}
