import { LockSimple } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { Buddy } from "@/components/illustrations/Buddy";
import { Footer } from "@/components/marketing/Footer";
import { LiveDemo } from "@/components/marketing/LiveDemo";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { TrackTile } from "@/components/ui/TrackTile";
import { allTracks, lessonUrl, trackLessons } from "@/lib/content";
import { getExercise } from "@/lib/exercises";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: { absolute: m.site.title }, description: m.site.description };
}

export default async function LandingPage() {
  const locale = await getLocale();
  const t = (await getMessages()).landing;
  const tracks = allTracks(locale).map((tr) => ({ ...tr, lessons: trackLessons(tr.slug, locale) }));
  const first = tracks.find((t) => t.lessons.length)?.lessons[0];
  const firstHref = first ? lessonUrl(first) : "/belajar";
  const demoExercise = getExercise("mulai-ngoding-programming-01", locale);

  return (
    <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
      <MarketingNav />
      <main className="flex flex-col gap-24 pb-16 lg:gap-36">
        {/* Hero: a small sky world. Clouds drift and coins bob; the buddy waves and speaks real code. */}
        <section className="pixel relative mt-2 overflow-hidden bg-gradient-to-b from-sky-50 to-page">
          <PixelIcon name="cloud" size={96} className="animate-drift absolute top-8 left-[46%] hidden opacity-90 md:block" />
          <PixelIcon name="cloud" size={64} className="animate-drift absolute top-24 right-8 [animation-delay:1.5s]" />
          <PixelIcon name="cloud" size={48} className="animate-drift absolute bottom-28 left-6 opacity-80 [animation-delay:3s]" />
          <PixelIcon name="star" size={28} className="animate-bob absolute top-14 right-[34%] hidden lg:block" />
          <div className="relative grid items-end gap-10 px-6 pt-12 pb-0 md:px-12 lg:grid-cols-[1.25fr_1fr] lg:pt-16">
            <div className="flex flex-col gap-6 pb-14">
              <p className="pixel w-fit bg-sun-400 px-3 py-1 font-pixel text-small font-bold text-ink">{t.badge}</p>
              <h1 className="text-display [text-shadow:3px_3px_0_var(--sun-400)]">{t.title}</h1>
              <p className="max-w-[48ch] text-body-lg text-secondary">
                {t.lead}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href={firstHref} className={buttonClasses("primary", "lg")}>
                  <span aria-hidden="true">▶</span> {t.startLevel}
                </Link>
                <Link href="/belajar" className={buttonClasses("secondary", "lg")}>
                  {t.seeMap}
                </Link>
              </div>
              <ul className="flex flex-wrap gap-3">
                {t.facts.map((f) => (
                  <li key={f} className="pixel bg-surface/80 px-2.5 py-1 font-pixel text-small text-ink">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden="true" className="relative flex items-end justify-center gap-4">
              <div className="mb-56 flex gap-2">
                <PixelIcon name="coin" size={22} className="animate-bob" />
                <PixelIcon name="coin" size={22} className="animate-bob [animation-delay:0.3s]" />
                <PixelIcon name="coin" size={22} className="animate-bob [animation-delay:0.6s]" />
              </div>
              <div className="relative flex flex-col items-center">
                <p className="pixel relative mb-4 bg-surface px-4 py-3 font-mono text-small whitespace-nowrap text-ink after:absolute after:-bottom-[9px] after:left-1/2 after:size-3 after:-translate-x-1/2 after:bg-ink">
                  console.log(<span className="text-teal-700">&quot;Halo!&quot;</span>)
                </p>
                <Buddy action="wave" interactive className="h-48 md:h-56" />
              </div>
            </div>
          </div>
          {/* Ground the scene stands on, with a buddy walking across it. */}
          <div aria-hidden="true" className="relative h-14 border-t-[3px] border-ink bg-dirt shadow-[inset_0_12px_0_var(--teal-400)]">
            <Buddy action="walk" className="absolute bottom-full left-8 h-12 md:left-16" />
          </div>
        </section>

        <section aria-labelledby="jalur" className="flex flex-col gap-8">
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
          <ol className="grid gap-6 md:grid-cols-2">
            {tracks.map((tr, i) => (
              <li key={tr.slug} className="grid">
                <Card tone={trackMeta(tr.slug).tone} hover className="flex items-start gap-4">
                  <TrackTile track={tr.slug} size={52} className="pixel" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-pixel text-small font-bold text-secondary">{t.world(i + 1)}</span>
                    <Link href={`/belajar/${tr.slug}`} className="text-h3 font-pixel font-bold after:absolute after:inset-0">
                      {tr.title}
                    </Link>
                    <span className="text-small text-secondary">{tr.description}</span>
                    <span className="mt-2 flex items-center gap-1.5 font-pixel text-body font-bold">
                      {tr.lessons.length ? (
                        t.levels(tr.lessons.length)
                      ) : (
                        <>
                          <LockSimple weight="fill" size={16} aria-hidden="true" /> {t.soon}
                        </>
                      )}
                    </span>
                  </span>
                </Card>
              </li>
            ))}
          </ol>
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
          <div className="grid items-end gap-6 px-8 pt-10 md:grid-cols-[1fr_auto] md:px-14 md:pt-14">
            <div className="flex flex-col items-start gap-5 pb-12">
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
