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

export function HomeHero({ tracks, lessons }: { tracks: Course[]; lessons: Level[] }) {
  const m = useMessages();
  const name = useDisplayName();
  const ready = useHydrated();
  const career=useProgress(s=>s.careerGoal);
  const target=goals.find(([id])=>id===career);
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited?.lessonId ?? null);
  const point = resumePoint(lessons, completed, last);
  const [greeting, setGreeting] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setGreeting(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section aria-labelledby="sapa" className="pixel relative isolate overflow-hidden bg-page">
      <PixelIcon name="cloud" size={80} className="absolute top-1 right-[22%] -z-10 opacity-60 md:top-6 md:right-[6%] md:opacity-100" />
      <PixelIcon name="cloud" size={48} className="absolute top-[40%] left-[38%] -z-10 opacity-80" />
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 px-3 pt-2 pb-4 sm:px-6 md:grid-cols-[minmax(0,200px)_minmax(0,1fr)] md:items-end md:gap-x-10 md:px-10 md:pt-8 md:pb-0">
        <div className="flex justify-center max-md:col-start-2 max-md:row-start-1 md:pt-14">
          <Buddy
            action={greeting ? "wave" : point?.kind === "done" ? "victory" : "idle"}
            say={greeting ? m.home.hi : undefined}
            interactive
            className="h-18 max-md:[&>span.absolute]:hidden md:h-44"
          />
        </div>
        <div className="contents md:flex md:min-w-0 md:flex-col md:gap-4 md:pb-10">
          <h1 id="sapa" className="text-h1 [overflow-wrap:anywhere] max-md:col-start-1 max-md:row-start-1 max-md:py-3 max-md:pl-1">
            {m.home.hello(name)}
          </h1>
          {ready && target && target[0] !== "explore" && (
            <Link href={goalLink(target[0])} className="col-span-full mb-2 flex min-h-11 w-fit items-center gap-3 font-pixel text-body-lg hover:underline">
              <TrackTile track={target[2]} size={32} />
              {target[1]} →
            </Link>
          )}
          {!ready ? (
            <Skeleton className="col-span-full h-56 w-full" />
          ) : point ? (
            <Resume tracks={tracks} lessons={lessons} level={point.lesson} kind={point.kind} />
          ) : (
            <div className="pixel col-span-full flex flex-col items-start gap-3 bg-surface p-4 sm:gap-4 sm:p-6">
              <p className="font-pixel text-body-lg text-secondary">{m.home.newTitle}</p>
              <p className="max-w-[48ch]">{m.home.newBody}</p>
              <div className="grid w-full grid-cols-2 gap-3 max-sm:[&>a]:px-1 max-sm:[&>a]:text-body sm:flex sm:flex-wrap">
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
      <div aria-hidden="true" className="h-5 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)] md:h-8" />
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
    <div className="pixel col-span-full flex min-w-0 flex-col gap-3 bg-surface p-4 [overflow-wrap:anywhere] sm:gap-4 sm:p-6">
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
      <div className="grid gap-3 sm:flex sm:flex-wrap">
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
