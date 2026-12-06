import type { Metadata } from "next";
import { TrackCard } from "@/components/lesson/TrackCard";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/shell/TechIcon";
import { allTracks, lessonId, lessonUrl, trackLessons } from "@/lib/content";
import { TRACKS } from "@/lib/tracks";

export const metadata: Metadata = {
  title: "Jalur Belajar",
  description: "Pilih jalur belajar coding gratis: Mulai Ngoding, HTML, CSS, dan JavaScript.",
};

export default function BelajarPage() {
  const tracks = allTracks();
  const upcoming = Object.entries(TRACKS).filter(([slug]) => !tracks.some((t) => t.slug === slug));
  return (
    <div className="flex flex-col gap-10">
      <header className="flex max-w-[60ch] flex-col gap-2">
        <h1 className="text-h1">Pilih Dunia</h1>
        <p className="text-secondary">Tiap jalur belajar adalah satu dunia berisi level-level pendek. Baru pertama kali ngoding? Mulai dari Dunia 1.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {tracks.map((t, i) => {
          const lessons = trackLessons(t.slug);
          return (
            <Reveal key={t.slug} index={i} className="grid">
              <TrackCard
                world={i + 1}
                slug={t.slug}
                title={t.title}
                description={t.description}
                lessonIds={lessons.map(lessonId)}
                firstHref={lessons[0] && lessonUrl(lessons[0])}
              />
            </Reveal>
          );
        })}
      </div>
      <section aria-labelledby="segera" className="flex flex-col gap-4">
        <h2 id="segera" className="text-h3">
          Dunia berikutnya
        </h2>
        <ul className="flex flex-wrap gap-2">
          {upcoming.map(([slug, t]) => (
            <li key={slug}>
              <Pill tone="muted" icon={<TechIcon icon={t.icon} color={t.accent} />} className="h-9 px-4 text-small">
                {t.title}
              </Pill>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
