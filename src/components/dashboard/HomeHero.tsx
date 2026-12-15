"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { TrackBar } from "@/components/progress/LessonProgress";
import { useDisplayName } from "@/components/progress/ProfileSummary";
import { TrackTile } from "@/components/ui/TrackTile";
import { buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { Skeleton } from "@/components/ui/Skeleton";
import type { LessonSummary } from "@/lib/content";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { resumePoint } from "@/lib/recommend";
import {goals,goalLink} from "@/lib/auth/goals";
import { trackMeta } from "@/lib/tracks";

type Level = Pick<LessonSummary, "id" | "track" | "moduleSlug" | "title" | "href">;
type Course = { slug: string; title: string; world: number };

/** Home: your character says hi, shows where you left off, and one button to continue. */
export function HomeHero({ tracks, lessons }: { tracks: Course[]; lessons: Level[] }) {
  const m = useMessages();
  const name = useDisplayName();
  const ready = useHydrated();
  const career=useProgress(s=>s.careerGoal);
  const target=goals.find(([id])=>id===career);
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited?.lessonId ?? null);
  const point = resumePoint(lessons, completed, last);
  // Wave hello on arrival, then idle (hover makes it wave again).
  const [greeting, setGreeting] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setGreeting(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section aria-labelledby="sapa" className="pixel relative isolate overflow-hidden bg-page">
      <PixelIcon name="cloud" size={80} className="absolute top-6 right-[6%] -z-10" />
      <PixelIcon name="cloud" size={48} className="absolute top-[40%] left-[38%] -z-10 opacity-80" />
      <div className="grid items-end gap-x-10 gap-y-4 px-5 pt-8 sm:px-10 md:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
        <div className="flex justify-center pt-14 max-md:order-last">
          <Buddy
            action={greeting ? "wave" : point?.kind === "done" ? "victory" : "idle"}
            say={greeting ? m.home.hi : undefined}
            interactive
            className="h-32 sm:h-44"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-4 md:pb-10">
          <h1 id="sapa" className="text-h1 break-words">
            {m.home.hello(name)}
          </h1>
          {ready&&target&&target[0]!=="explore"&&<Link href={goalLink(target[0])} className="flex w-fit items-center gap-3 font-pixel text-body-lg hover:underline"><TrackTile track={target[2]} size={32}/>{target[1]} →</Link>}
          {!ready ? (
            <Skeleton className="h-56 w-full" />
          ) : point ? (
            <Resume tracks={tracks} lessons={lessons} level={point.lesson} kind={point.kind} />
          ) : (
            <div className="pixel flex flex-col items-start gap-4 bg-surface p-5 sm:p-6">
              <p className="font-pixel text-body-lg text-secondary">{m.home.newTitle}</p>
              <p className="max-w-[48ch]">{m.home.newBody}</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/belajar" className={buttonClasses("primary", "lg")}>
                  <span aria-hidden="true">▶</span> {m.home.pick}
                </Link>
                <Link href="/karakter" className={buttonClasses("secondary", "lg")}>
                  {m.home.editCharacter}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
    </section>
  );
}

function Resume({ tracks, lessons, level, kind }: { tracks: Course[]; lessons: Level[]; level: Level; kind: "resume" | "next" | "done" }) {
  const m = useMessages();
  const locale = useLocale();
  const meta = trackMeta(level.track, locale);
  const track = tracks.find((t) => t.slug === level.track);
  const course = lessons.filter((l) => l.track === level.track);
  const n = course.indexOf(level) + 1;
  const area = [...new Set(course.slice(0, n).map((l) => l.moduleSlug))].length;
  return (
    <div className="pixel flex flex-col gap-4 bg-surface p-5 sm:p-6">
      <p className="font-pixel text-body-lg text-secondary">{m.home[kind]}</p>
      <div className="flex items-center gap-4">
        <TrackTile track={level.track} size={56} />
        <div className="min-w-0">
          <p className="font-pixel text-h3">{track?.title ?? meta.title}</p>
          <p className="font-pixel text-body-lg text-secondary">
            {m.home.levelArea(track?.world ?? 1, n, area)}
          </p>
        </div>
      </div>
      <p className="text-h2">{level.title}</p>
      <TrackBar lessonIds={course.map((l) => l.id)} title={track?.title ?? meta.title} />
      <div className="flex flex-wrap gap-3">
        {kind === "done" ? (
          <Link href="/belajar" className={buttonClasses("primary", "lg")}>
            <span aria-hidden="true">▶</span> {m.home.pickNew}
          </Link>
        ) : (
          <Link href={level.href} className={buttonClasses("primary", "lg")}>
            <span aria-hidden="true">▶</span> {m.home.continue}
          </Link>
        )}
        <Link href={kind === "done" ? `/belajar/${level.track}` : "/belajar"} className={buttonClasses("secondary", "lg")}>
          {kind === "done" ? m.home.viewMap : m.home.pickOther}
        </Link>
      </div>
    </div>
  );
}
