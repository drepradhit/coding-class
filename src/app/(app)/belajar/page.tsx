import type { Metadata } from "next";
import { TrackCard } from "@/components/lesson/TrackCard";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/shell/TechIcon";
import { allTracks, lessonId, lessonUrl, trackLessons } from "@/lib/content";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { TRACKS } from "@/lib/tracks";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: m.learn.title, description: m.learn.description };
}

export default async function BelajarPage() {
  const locale = await getLocale();
  const m = await getMessages();
  const tracks = allTracks(locale);
  const upcoming = Object.entries(TRACKS).filter(([slug]) => !tracks.some((t) => t.slug === slug));
  return (
    <div className="flex flex-col gap-10">
      <header className="flex max-w-[60ch] flex-col gap-2">
        <h1 className="text-h1">{m.learn.title}</h1>
        <p className="text-secondary">{m.learn.intro}</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {tracks.map((t, i) => {
          const lessons = trackLessons(t.slug, locale);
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
          {m.learn.upcoming}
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
