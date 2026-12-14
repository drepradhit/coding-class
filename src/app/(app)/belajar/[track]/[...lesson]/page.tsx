import { Walkthrough } from "@/components/learning/Walkthrough";
import { walkthrough } from "../../../../../../content/walkthroughs";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bossUrl } from "@/lib/boss";
import { LessonSidebar } from "@/components/lesson/LessonSidebar";
import { LessonLockWall } from "@/components/lesson/LessonLockWall";
import { MDXContent } from "@/components/lesson/MDXContent";
import { auth, authConfigured } from "@/lib/auth/auth";
import { isLessonGated } from "@/lib/auth/gate";
import { PrevNext } from "@/components/lesson/PrevNext";
import { LevelHud } from "@/components/lesson/LevelHud";
import { LessonVisit } from "@/components/progress/LessonProgress";
import { allLessons, allTracks, getLesson, getTrack, lessonId, lessonNeighbors, lessonUrl, trackLessons, trackModules } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";
import { getLocale, getMessages } from "@/lib/i18n/server";

export function generateStaticParams() {
  return allLessons().map((l) => ({ track: l.trackSlug, lesson: l.slug.split("/") }));
}

async function load(params: PageProps<"/belajar/[track]/[...lesson]">["params"]) {
  const { track, lesson } = await params;
  return { track, lesson: getLesson(track, lesson.join("/"), await getLocale()) };
}

export async function generateMetadata({ params }: PageProps<"/belajar/[track]/[...lesson]">): Promise<Metadata> {
  const { lesson } = await load(params);
  if (!lesson) return {};
  const og = `/api/og?l=${encodeURIComponent(lessonId(lesson))}`;
  return {
    title: lesson.title,
    description: lesson.description,
    alternates: { canonical: lessonUrl(lesson) },
    openGraph: { title: lesson.title, description: lesson.description, type: "article", images: [{ url: og, width: 1200, height: 630 }] },
  };
}

export default async function LessonPage({ params }: PageProps<"/belajar/[track]/[...lesson]">) {
  const { track, lesson } = await load(params);
  const locale = await getLocale();
  const m = await getMessages();
  const t = getTrack(track, locale);
  if (!lesson || !t) notFound();
  const { prev, next } = lessonNeighbors(track, lesson.slug, locale);
  const ref = (l: typeof prev) => (l ? { href: lessonUrl(l), title: l.title } : null);
  const onward = track === "cyber" && next?.moduleSlug !== lesson.moduleSlug
    ? { href: bossUrl(track, lesson.moduleSlug), title: m.boss.title(lesson.module) }
    : ref(next);
  const id = lessonId(lesson);
  const trackIds = trackLessons(track, locale).map(lessonId);
  const index = trackIds.indexOf(id);
  const code = `${allTracks().findIndex((x) => x.slug === track) + 1}-${index + 1}`;

  // Gate lesson 4+ for guests. Only check the session when login is actually configured.
  const session = authConfigured() && isLessonGated(index) ? await auth.api.getSession({ headers: await headers() }) : null;
  const gated = authConfigured() && isLessonGated(index) && !session;

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
      <LessonSidebar trackTitle={t.title} modules={trackModules(track, locale)} current={lesson.slug} />
      <article data-cyber={track === "cyber" || undefined} className="min-w-0 max-w-[760px]" data-pagefind-body data-pagefind-filter="tipe:Materi">
        <LevelHud
          id={id}
          track={track}
          exercises={lesson.exercises}
          code={code}
          mapHref={`/belajar/${track}`}
          checkpoints={lesson.toc.map(({ title, url }) => ({ title, url }))}
          trackLessonIds={trackIds}
          next={onward}
        >
        <nav aria-label={m.lesson.breadcrumb} className="mb-3 text-small text-muted">
          <Link href="/belajar" className="rounded-control hover:text-primary">{m.lesson.learn}</Link>
          {" / "}
          <Link href={`/belajar/${track}`} className="rounded-control hover:text-primary">{t.title}</Link>
          {" / "}
          <span>{lesson.module}</span>
        </nav>
        <h1 className="text-h1">{lesson.title}</h1>
        <p className="mt-2 mb-8 font-pixel text-body-lg text-secondary">
          {m.lesson.minutes(lesson.duration)} · {m.lesson.level[lesson.level]}
        </p>
        {lesson.locale !== locale && (
          <p className="pixel mb-8 bg-sun-50 px-4 py-3 text-small">{m.lesson.translationMissing}</p>
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "LearningResource",
                name: lesson.title,
                description: lesson.description,
                inLanguage: lesson.locale,
                educationalLevel: lesson.level,
                timeRequired: `PT${lesson.duration}M`,
                dateModified: lesson.updatedAt,
                isAccessibleForFree: true,
                url: `${SITE_URL}${lessonUrl(lesson)}`,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: m.lesson.learn, item: `${SITE_URL}/belajar` },
                  { "@type": "ListItem", position: 2, name: t.title, item: `${SITE_URL}/belajar/${track}` },
                  { "@type": "ListItem", position: 3, name: lesson.title, item: `${SITE_URL}${lessonUrl(lesson)}` },
                ],
              },
            ],
          }}
        />
        {gated ? (
          <LessonLockWall href={lessonUrl(lesson)} />
        ) : (
          <>
            <LessonVisit id={id} />
            {track !== "cyber" && <Walkthrough key={id} w={walkthrough(id, locale)} />}
            <MDXContent code={lesson.body} />
          </>
        )}
        </LevelHud>
        {track !== "cyber" && <PrevNext prev={ref(prev)} next={ref(next)} />}
      </article>
    </div>
  );
}
