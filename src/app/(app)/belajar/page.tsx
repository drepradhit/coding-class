import type { Metadata } from "next";
import { TrackCard } from "@/components/lesson/TrackCard";
import { Reveal } from "@/components/ui/Reveal";
import { allTracks, lessonId, lessonUrl, trackLessons } from "@/lib/content";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { CATEGORIES, TRACKS, trackMeta } from "@/lib/tracks";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: m.learn.title, description: m.learn.description };
}

export default async function BelajarPage() {
  const locale = await getLocale();
  const m = await getMessages();
  const tracks = allTracks(locale);
  const slugs = Object.keys(TRACKS);
  return (
    <div className="flex flex-col gap-12">
      <header className="flex max-w-[60ch] flex-col gap-2">
        <h1 className="text-h1">{m.learn.title}</h1>
        <p className="text-secondary">{m.learn.intro}</p>
      </header>
      {CATEGORIES.map((cat) => (
        <section key={cat} aria-labelledby={`cat-${cat}`} className="flex flex-col gap-4">
          <h2 id={`cat-${cat}`} className="text-h2">
            {m.learn.categories[cat]}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {slugs
              .filter((slug) => trackMeta(slug).category === cat)
              .map((slug, i) => {
                const t = tracks.find((x) => x.slug === slug);
                const lessons = trackLessons(slug, locale);
                return (
                  <Reveal key={slug} index={i} className="grid">
                    <TrackCard
                      world={slugs.indexOf(slug) + 1}
                      slug={slug}
                      title={t?.title ?? trackMeta(slug, locale).title}
                      description={t?.description ?? ""}
                      lessonIds={lessons.map(lessonId)}
                      firstHref={lessons[0] && lessonUrl(lessons[0])}
                    />
                  </Reveal>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
