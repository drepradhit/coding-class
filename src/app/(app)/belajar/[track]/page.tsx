import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/lesson/MDXContent";
import { AdventureMap } from "@/components/map/AdventureMap";
import { TrackBar, TrackBuddy } from "@/components/progress/LessonProgress";
import { ComingSoon } from "@/components/shell/ComingSoon";
import { TrackTile } from "@/components/ui/TrackTile";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { SITE_URL } from "@/lib/site";
import { bossKey, bossUrl, fightable } from "@/lib/boss";
import {
  getTrack,
  lessonId,
  lessonUrl,
  trackLessons,
  trackModules,
} from "@/lib/content";
import { getExercise } from "@/lib/exercises";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { TRACKS, trackMeta } from "@/lib/tracks";

const hasBoss = (lessons: { exercises: string[] }[]) =>
  lessons.some((l) =>
    l.exercises.some((id) => {
      const e = getExercise(id);
      return !!e && fightable(e);
    }),
  );

export function generateStaticParams() {
  return Object.keys(TRACKS).map((track) => ({ track }));
}

export async function generateMetadata({
  params,
}: PageProps<"/belajar/[track]">): Promise<Metadata> {
  const { track } = await params;
  const t = getTrack(track, await getLocale());
  return {
    title: (await getMessages()).course.metaTitle(
      t?.title ?? trackMeta(track, await getLocale()).title,
    ),
    description: t?.description,
  };
}

export default async function TrackPage({
  params,
}: PageProps<"/belajar/[track]">) {
  const { track } = await params;
  if (!(track in TRACKS)) notFound();
  const locale = await getLocale();
  const m = await getMessages();
  const t = getTrack(track, locale);
  const meta = trackMeta(track, locale);
  const modules = trackModules(track, locale);
  if (!t || modules.length === 0)
    return (
      <ComingSoon title={meta.title} description={m.course.soon(meta.title)} />
    );
  const lessons = trackLessons(track, locale);
  const first = lessons[0]!;
  const world = Object.keys(TRACKS).indexOf(track) + 1;

  return (
    <div className="flex flex-col gap-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: m.course.metaTitle(t.title),
          description: t.description,
          inLanguage: locale,
          isAccessibleForFree: true,
          url: `${SITE_URL}/belajar/${track}`,
          provider: {
            "@type": "Organization",
            name: "Coding Class",
            url: SITE_URL,
          },
        }}
      />
      <header
        className="pixel relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 overflow-hidden p-4 sm:gap-5 sm:p-6 md:flex md:p-8"
        style={{ backgroundColor: `var(--${meta.tone}-50)` }}
      >
        <PixelIcon
          name="cloud"
          size={64}
          className="absolute top-4 right-6 opacity-80"
        />
        <TrackTile track={track} size={80} className="relative max-md:col-start-1 max-md:row-span-2 max-md:row-start-1 max-md:size-14! max-md:[&>svg]:size-11" />
        <div className="relative contents md:flex md:min-w-0 md:flex-1 md:flex-col md:gap-2">
          <span className="relative w-fit bg-ink px-2 font-pixel text-small text-on-dark sm:text-body-lg">
            {m.course.summary(world, lessons.length, modules.length)}
          </span>
          <h1 className="relative text-h1 [overflow-wrap:anywhere] max-md:-mt-2">{t.title}</h1>
          <div className="col-span-full max-w-[60ch] text-secondary max-md:order-1 max-sm:[&_.lesson-prose]:text-body">
            <MDXContent code={t.body} />
          </div>
          <div className="col-span-full max-w-sm">
            <TrackBar lessonIds={lessons.map(lessonId)} title={t.title} />
          </div>
        </div>
        <div className="relative col-span-full flex items-end gap-4 max-md:[&>a]:flex-1 max-md:[&>span]:h-16">
          <TrackBuddy lessonIds={lessons.map(lessonId)} />
          <Link
            href={lessonUrl(first)}
            className={buttonClasses("primary", "lg")}
          >
            <span aria-hidden="true">▶</span> {m.course.start}
          </Link>
        </div>
      </header>

      <section aria-labelledby="peta" className="flex flex-col gap-3">
        <h2 id="peta" className="text-h2">
          {m.course.map(t.title)}
        </h2>
        <p className="text-small text-secondary">{m.course.mapHint}</p>
        <AdventureMap
          world={world}
          levels={modules.flatMap((mod) => [
            ...mod.lessons.map((l) => ({
              id: lessonId(l),
              title: l.title,
              href: lessonUrl(l),
              module: l.moduleSlug,
            })),
            ...(hasBoss(mod.lessons)
              ? [
                  {
                    id: bossKey(track, mod.slug),
                    title: m.boss.title(mod.title),
                    href: bossUrl(track, mod.slug),
                    module: mod.slug,
                    boss: true,
                  },
                ]
              : []),
          ])}
        />
      </section>
    </div>
  );
}
