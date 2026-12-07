import type { Metadata } from "next";
import {
  Code,
  Compass,
  Database,
  Globe,
  PaintBrush,
} from "@phosphor-icons/react/dist/ssr";
import { TrackCard } from "@/components/lesson/TrackCard";
import { WorldSelectHero } from "@/components/lesson/WorldSelectHero";
import { WorldMap } from "@/components/map/WorldMap";
import { Reveal } from "@/components/ui/Reveal";
import { allTracks, lessonId, lessonUrl, trackLessons } from "@/lib/content";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { CATEGORIES, TRACKS, trackMeta } from "@/lib/tracks";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: m.learn.title, description: m.learn.description };
}

const CATEGORY_ICON = {
  basics: Compass,
  web: Globe,
  languages: Code,
  data: Database,
  design: PaintBrush,
} as const;

export default async function BelajarPage() {
  const locale = await getLocale();
  const m = await getMessages();
  const tracks = allTracks(locale);
  const slugs = Object.keys(TRACKS);
  const stops = slugs.map((slug) => {
    const lessons = trackLessons(slug, locale);
    return {
      slug,
      title: trackMeta(slug, locale).title,
      href: lessons[0] ? lessonUrl(lessons[0]) : `/belajar/${slug}`,
      lessonIds: lessons.map(lessonId),
      total: lessons.length,
    };
  });
  return (
    <div className="flex flex-col gap-12">
      <WorldSelectHero />
      <section aria-labelledby="peta" className="flex flex-col gap-4">
        <div className="flex max-w-[52ch] flex-col gap-1">
          <h2 id="peta" className="text-h2">{m.worldMap.title}</h2>
          <p className="text-secondary">{m.worldMap.intro}</p>
        </div>
        <WorldMap stops={stops} />
      </section>
      {CATEGORIES.map((cat) => {
        const Icon = CATEGORY_ICON[cat];
        const count = slugs.filter(
          (slug) => trackMeta(slug).category === cat,
        ).length;
        return (
          <section
            key={cat}
            aria-labelledby={`cat-${cat}`}
            className="flex flex-col gap-4"
          >
            {/* Pixel banner per region. */}
            <h2
              id={`cat-${cat}`}
              className="flex w-fit items-center gap-3 bg-ink py-1.5 pr-4 pl-2 font-pixel text-h3 text-on-dark [clip-path:polygon(0_0,100%_0,calc(100%-10px)_50%,100%_100%,0_100%)]"
            >
              <span className="grid size-8 place-items-center bg-sun-400 text-ink">
                <Icon weight="fill" size={18} aria-hidden="true" />
              </span>
              {m.learn.categories[cat]}
              <span className="pr-3 text-small text-on-dark/70">
                {m.learn.worlds(count)}
              </span>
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
        );
      })}
    </div>
  );
}
