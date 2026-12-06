import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/lesson/MDXContent";
import { AdventureMap } from "@/components/map/AdventureMap";
import { TrackBar, TrackBuddy } from "@/components/progress/LessonProgress";
import { ComingSoon } from "@/components/shell/ComingSoon";
import { TechIcon } from "@/components/shell/TechIcon";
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

/** An area gets a boss when at least one of its exercises can be a fight round. */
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
        className="relative flex flex-col gap-5 overflow-hidden p-6 pixel sm:p-8 md:flex-row md:items-center"
        style={{ backgroundColor: `var(--${meta.tone}-50)` }}
      >
        <PixelIcon
          name="cloud"
          size={64}
          className="absolute top-4 right-6 opacity-80"
        />
        <span className="relative grid size-20 shrink-0 place-items-center bg-surface pixel">
          <TechIcon icon={meta.icon} size={44} color={meta.accent} />
        </span>
        <div className="relative flex flex-1 flex-col gap-2">
          <span className="w-fit bg-ink px-2 font-pixel text-body-lg text-on-dark">
            {m.course.summary(world, lessons.length, modules.length)}
          </span>
          <h1 className="text-h1">{t.title}</h1>
          <div className="max-w-[60ch] text-secondary">
            <MDXContent code={t.body} />
          </div>
          <div className="max-w-sm">
            <TrackBar lessonIds={lessons.map(lessonId)} title={t.title} />
          </div>
        </div>
        <div className="relative flex items-end gap-4">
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
            // Each area ends with its boss, when the area has questions to fight with.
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
