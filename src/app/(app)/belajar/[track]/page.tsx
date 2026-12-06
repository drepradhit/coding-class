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
import { allTracks, getTrack, lessonId, lessonUrl, trackLessons, trackModules } from "@/lib/content";
import { TRACKS, trackMeta } from "@/lib/tracks";

export function generateStaticParams() {
  return Object.keys(TRACKS).map((track) => ({ track }));
}

export async function generateMetadata({ params }: PageProps<"/belajar/[track]">): Promise<Metadata> {
  const { track } = await params;
  const t = getTrack(track);
  return { title: `Belajar ${t?.title ?? trackMeta(track).title}`, description: t?.description };
}

export default async function TrackPage({ params }: PageProps<"/belajar/[track]">) {
  const { track } = await params;
  if (!(track in TRACKS)) notFound();
  const t = getTrack(track);
  const meta = trackMeta(track);
  const modules = trackModules(track);
  if (!t || modules.length === 0)
    return <ComingSoon title={meta.title} description={`Materi ${meta.title} sedang ditulis. Sambil menunggu, kamu bisa mulai dari jalur Fase 1.`} />;
  const lessons = trackLessons(track);
  const first = lessons[0]!;
  const world = allTracks().findIndex((x) => x.slug === track) + 1;

  return (
    <div className="flex flex-col gap-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: `Belajar ${t.title}`,
          description: t.description,
          inLanguage: "id",
          isAccessibleForFree: true,
          url: `${SITE_URL}/belajar/${track}`,
          provider: { "@type": "Organization", name: "Coding Class", url: SITE_URL },
        }}
      />
      <header className="pixel relative flex flex-col gap-5 overflow-hidden p-6 sm:p-8 md:flex-row md:items-center" style={{ backgroundColor: `var(--${meta.tone}-50)` }}>
        <PixelIcon name="cloud" size={64} className="absolute top-4 right-6 opacity-80" />
        <span className="pixel relative grid size-20 shrink-0 place-items-center bg-surface">
          <TechIcon icon={meta.icon} size={44} color={meta.accent} />
        </span>
        <div className="relative flex flex-1 flex-col gap-2">
          <span className="w-fit bg-ink px-2 font-pixel text-body-lg text-on-dark">
            Dunia {world} · {lessons.length} level · {modules.length} area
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
          <Link href={lessonUrl(first)} className={buttonClasses("primary", "lg")}>
            <span aria-hidden="true">▶</span> Mulai belajar
          </Link>
        </div>
      </header>

      <section aria-labelledby="peta" className="flex flex-col gap-3">
        <h2 id="peta" className="text-h2">
          Peta {t.title}
        </h2>
        <p className="text-small text-secondary">Ikuti jalannya dari level 1. Bintang berarti selesai, tanda ▶ adalah posisimu sekarang.</p>
        <AdventureMap world={world} levels={lessons.map((l) => ({ id: lessonId(l), title: l.title, href: lessonUrl(l), module: l.module }))} />
      </section>
    </div>
  );
}
