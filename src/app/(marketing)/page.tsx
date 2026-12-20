import type { Metadata } from "next";
import Link from "next/link";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { Buddy } from "@/components/illustrations/Buddy";
import { Footer } from "@/components/marketing/Footer";
import { HeroAnimation } from "@/components/marketing/HeroAnimation";
import { LiveDemo } from "@/components/marketing/LiveDemo";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TrackTile } from "@/components/ui/TrackTile";
import { allTracks, lessonUrl, trackLessons } from "@/lib/content";
import { getExercise } from "@/lib/exercises";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { CATEGORIES, trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

const FEATURED_PER_CATEGORY = 4;

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: { absolute: m.site.title }, description: m.site.description };
}

export default async function LandingPage() {
  const locale = await getLocale();
  const m = await getMessages();
  const t = m.landing;
  const tracks = allTracks(locale).map((tr) => ({ ...tr, lessons: trackLessons(tr.slug, locale) }));
  const first = tracks.find((t) => t.lessons.length)?.lessons[0];
  const firstHref = first ? lessonUrl(first) : "/belajar";
  const demoExercise = getExercise("mulai-ngoding-programming-01", locale);

  const sections = CATEGORIES.map((cat) => {
    const inCat = tracks.filter((tr) => trackMeta(tr.slug).category === cat);
    return { cat, shown: inCat.slice(0, FEATURED_PER_CATEGORY), extra: Math.max(0, inCat.length - FEATURED_PER_CATEGORY) };
  }).filter((s) => s.shown.length);

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-5 lg:px-10">
      <MarketingNav />
      <main className="flex flex-col gap-14 pb-10 sm:gap-24 sm:pb-16 lg:gap-36">
        <section className="flex flex-col gap-7 pt-4 sm:gap-8 sm:pt-6 lg:pt-10">
          <div className="flex max-w-[52ch] flex-col gap-4 sm:gap-5">
            <h1 className="text-display text-balance [text-shadow:3px_3px_0_var(--sun-400)]">{t.title}</h1>
            <p className="text-secondary sm:text-body-lg">{t.lead}</p>
            <div className="grid grid-cols-[0.9fr_1.1fr] gap-3 pt-1 max-sm:[&>a]:gap-1 max-sm:[&>a]:px-1 max-sm:[&>a]:text-body sm:flex sm:flex-wrap sm:gap-4">
              <Link href="/belajar" className={buttonClasses("primary", "lg")}>
                <span aria-hidden="true">▶</span> {t.startLevel}
              </Link>
              <Link href="/belajar" className={buttonClasses("secondary", "lg")}>
                {t.seeMap}
              </Link>
            </div>
          </div>

          <HeroAnimation />
        </section>

        <section aria-labelledby="jalur" className="flex flex-col gap-6 sm:gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex max-w-[52ch] flex-col gap-2">
              <h2 id="jalur" className="text-h1">
                {t.worldsTitle}
              </h2>
              <p className="text-secondary">{t.worldsBody}</p>
            </div>
            <Link href="/belajar" className={buttonClasses("secondary")}>
              {t.allCourses}
            </Link>
          </div>

          <div className="flex flex-col gap-8">
            {sections.map(({ cat, shown, extra }) => (
              <div key={cat} className="flex flex-col gap-4">
                <h3 className="flex w-fit items-center gap-2 bg-ink py-1 pr-4 pl-3 font-pixel text-body-lg text-on-dark [clip-path:polygon(0_0,100%_0,calc(100%-8px)_50%,100%_100%,0_100%)]">
                  {m.learn.categories[cat]}
                </h3>
                <ol className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                  {shown.map((tr) => (
                    <li key={tr.slug} className="grid">
                      <Card tone={trackMeta(tr.slug).tone} hover className="flex flex-col items-start gap-3 p-3 sm:flex-row sm:items-center sm:p-5">
                        <TrackTile track={tr.slug} size={44} className="pixel shrink-0" />
                        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <Link href={`/belajar/${tr.slug}`} className="font-pixel text-body-lg leading-tight font-bold [overflow-wrap:anywhere] after:absolute after:inset-0">
                            {tr.title}
                          </Link>
                          <span className="font-pixel text-small text-secondary">
                            {tr.lessons.length ? t.levels(tr.lessons.length) : t.soon}
                          </span>
                        </span>
                      </Card>
                    </li>
                  ))}
                  {extra > 0 && (
                    <li className="grid">
                      <Link
                        href="/belajar"
                        className="pixel flex min-h-12 items-center justify-center gap-2 bg-surface-muted px-3 text-center font-pixel text-body-lg text-ink transition-colors hover:bg-sun-50"
                      >
                        {t.more(extra)}
                      </Link>
                    </li>
                  )}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="coba" className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <h2 id="coba" className="text-h1">
              {t.arenaTitle}
            </h2>
            <p className="text-secondary">
              {t.arenaBody}
            </p>
            <Link href="/playground" className={cn(buttonClasses("secondary"), "w-fit")}>
              {t.openPlayground}
            </Link>
          </div>
          <LiveDemo />
        </section>

        {demoExercise && (
          <section aria-labelledby="latihan" className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="order-2 lg:order-1">
              <ExerciseView exercise={demoExercise} />
            </div>
            <div className="order-1 flex flex-col gap-4 lg:order-2">
              <h2 id="latihan" className="text-h1">
                {t.questTitle}
              </h2>
              <p className="text-secondary">
                {t.questBody}
              </p>
              <Link href="/latihan" className={cn(buttonClasses("secondary"), "w-fit")}>
                {t.allExercises}
              </Link>
            </div>
          </section>
        )}

        <section aria-labelledby="mulai" className="pixel relative overflow-hidden bg-teal-400">
          <div className="grid items-end gap-6 px-5 pt-6 sm:px-8 sm:pt-10 md:grid-cols-[1fr_auto] md:px-14 md:pt-14">
            <div className="flex min-w-0 flex-col items-start gap-5 pb-7 sm:pb-12">
              <h2 id="mulai" className="max-w-[18ch] text-display text-[clamp(2.25rem,5vw,3.5rem)] text-ink">
                {t.ctaTitle}
              </h2>
              <p className="max-w-[48ch] text-body-lg text-ink">{t.ctaBody}</p>
              <Link href={firstHref} className={buttonClasses("secondary", "lg")}>
                <span aria-hidden="true">▶</span> {t.ctaButton}
              </Link>
            </div>
            <Buddy action="victory" className="hidden h-44 md:block" />
          </div>
          <div aria-hidden="true" className="h-10 border-t-[3px] border-ink bg-dirt" />
        </section>
      </main>
      <Footer />
    </div>
  );
}
