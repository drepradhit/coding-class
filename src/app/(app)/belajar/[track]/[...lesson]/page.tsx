import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonSidebar } from "@/components/lesson/LessonSidebar";
import { MDXContent } from "@/components/lesson/MDXContent";
import { PrevNext } from "@/components/lesson/PrevNext";
import { LevelHud } from "@/components/lesson/LevelHud";
import { LessonVisit } from "@/components/progress/LessonProgress";
import { allLessons, allTracks, getLesson, getTrack, lessonId, lessonNeighbors, lessonUrl, trackLessons, trackModules } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return allLessons().map((l) => ({ track: l.trackSlug, lesson: l.slug.split("/") }));
}

async function load(params: PageProps<"/belajar/[track]/[...lesson]">["params"]) {
  const { track, lesson } = await params;
  return { track, lesson: getLesson(track, lesson.join("/")) };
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
  const t = getTrack(track);
  if (!lesson || !t) notFound();
  const { prev, next } = lessonNeighbors(track, lesson.slug);
  const ref = (l: typeof prev) => (l ? { href: lessonUrl(l), title: l.title } : null);
  const id = lessonId(lesson);
  const trackIds = trackLessons(track).map(lessonId);
  const code = `${allTracks().findIndex((x) => x.slug === track) + 1}-${trackIds.indexOf(id) + 1}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
      <LessonSidebar trackTitle={t.title} modules={trackModules(track)} current={lesson.slug} />
      <article className="min-w-0 max-w-[760px]" data-pagefind-body data-pagefind-filter="tipe:Materi">
        <LevelHud
          id={id}
          code={code}
          mapHref={`/belajar/${track}`}
          checkpoints={lesson.toc.map(({ title, url }) => ({ title, url }))}
          trackLessonIds={trackIds}
          next={ref(next)}
        >
        <nav aria-label="Breadcrumb" className="mb-3 text-small text-muted">
          <Link href="/belajar" className="rounded-control hover:text-primary">Belajar</Link>
          {" / "}
          <Link href={`/belajar/${track}`} className="rounded-control hover:text-primary">{t.title}</Link>
          {" / "}
          <span>{lesson.module}</span>
        </nav>
        <h1 className="text-h1">{lesson.title}</h1>
        <p className="mt-2 mb-8 font-pixel text-body-lg text-secondary">
          {lesson.duration} menit · {lesson.level}
        </p>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "LearningResource",
                name: lesson.title,
                description: lesson.description,
                inLanguage: "id",
                educationalLevel: lesson.level,
                timeRequired: `PT${lesson.duration}M`,
                dateModified: lesson.updatedAt,
                isAccessibleForFree: true,
                url: `${SITE_URL}${lessonUrl(lesson)}`,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Belajar", item: `${SITE_URL}/belajar` },
                  { "@type": "ListItem", position: 2, name: t.title, item: `${SITE_URL}/belajar/${track}` },
                  { "@type": "ListItem", position: 3, name: lesson.title, item: `${SITE_URL}${lessonUrl(lesson)}` },
                ],
              },
            ],
          }}
        />
        <LessonVisit id={id} />
        <MDXContent code={lesson.body} />
        </LevelHud>
        <PrevNext prev={ref(prev)} next={ref(next)} />
      </article>
    </div>
  );
}
