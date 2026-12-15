"use client";

import { ArrowLeft, CheckCircle, FlagBanner, Star, Sword } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useHydrated, useProgress, type Progress } from "@/lib/progress/store";
import { nextOnRoad, t } from "@/lib/roadmaps";
import { cn } from "@/lib/utils";

type Checkpoint = { title: string; url: string };

type LevelHudProps = {
  id: string;
  track: string;
  /** The level's exercises; answering all of them right finishes the level. */
  exercises: string[];
  code: string;
  mapHref: string;
  checkpoints: Checkpoint[];
  trackLessonIds: string[];
  next: { href: string; title: string } | null;
  children: ReactNode;
};

// The exercises section is the level's boss fight (heading "Latihan" / "Exercises").
const isBoss = (c: Checkpoint) => ["latihan", "exercises"].includes(c.title.trim().toLowerCase());

/** Wraps a lesson as a game level: checkpoints on top that light up as you read, the finish action pinned below. */
export function LevelHud({ id, track, exercises, code, mapHref, checkpoints, trackLessonIds, next, children }: LevelHudProps) {
  const [active, setActive] = useState(-1);
  const done = useProgress((s) => !!s.completedLessons[id]);
  const { show } = useToast();
  const m = useMessages();
  const router = useRouter();
  const locale = useLocale();
  const hydrated = useHydrated();
  const trackDone = useProgress((s) => trackLessonIds.every((l) => s.completedLessons[l]));
  const started = useProgress((s) => s.roadmaps);
  const road = useMemo(() => nextOnRoad(started, track), [started, track]);
  const roadHref = road && trackDone ? `/roadmap/${road.slug}?dari=${track}` : null;
  // Where the countdown goes: the roadmap once the whole course is done, otherwise the next level.
  const target = roadHref ?? next?.href;
  const [countdown, setCountdown] = useState<number | null>(null);
  // Ready pose when the level starts, a victory dance right after finishing it.
  const [mood, setMood] = useState<BuddyAction>("ready");
  useEffect(() => {
    if (mood === "idle") return;
    const t = setTimeout(() => setMood("idle"), mood === "victory" ? 2600 : 1600);
    return () => clearTimeout(t);
  }, [mood]);

  useEffect(() => {
    const els = checkpoints.map((c) => document.getElementById(c.url.slice(1))).filter((el): el is HTMLElement => !!el);
    // A checkpoint counts once its heading passes the top third of the screen.
    const update = () => {
      const line = window.innerHeight / 3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? els.length - 1 : els.reduce((a, el, i) => (el.getBoundingClientRect().top < line ? i : a), -1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [checkpoints]);

  function finish() {
    const xp = useProgress.getState().completeLesson(id, trackLessonIds);
    setMood("victory");
    show(m.lesson.finished(xp), <CheckCircle weight="fill" aria-hidden="true" />);
  }

  // The last right answer finishes the level by itself, then a short countdown moves on.
  useEffect(() => {
    if (!hydrated || exercises.length === 0) return;
    const passed = (s: Progress) => exercises.every((e) => s.exercises[e]?.status === "passed");
    const now = useProgress.getState();
    // Passed on an earlier visit: just mark the level, without moving you away.
    if (passed(now)) {
      if (!now.completedLessons[id]) now.completeLesson(id, trackLessonIds);
      return;
    }
    return useProgress.subscribe((s) => {
      if (!passed(s) || s.completedLessons[id]) return;
      finish();
      if (track !== "cyber") setCountdown(5);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- finish only reads stable values
  }, [hydrated, id, exercises, trackLessonIds]);

  useEffect(() => {
    if (countdown === null || !target) return;
    if (countdown === 0) return router.push(target);
    const tick = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(tick);
  }, [countdown, target, router]);

  const reached = Math.max(0, active + 1);
  const current = checkpoints[active];

  return (
    <>
      <div className="sticky top-16 z-20 -mx-5 mb-8 flex flex-col gap-3 border-b-[3px] border-ink bg-surface px-5 py-3 lg:-mx-8 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href={mapHref} className="flex items-center gap-1.5 font-pixel text-body-lg text-secondary hover:text-ink">
            <ArrowLeft weight="bold" size={16} aria-hidden="true" /> {m.lesson.map}
          </Link>
          <span className="pixel bg-sun-400 px-2 font-pixel text-body-lg text-ink">{m.lesson.code(code)}</span>
          {done && (
            <span className="flex items-center gap-1 font-pixel text-body-lg text-teal-700">
              <Star weight="fill" size={16} aria-hidden="true" /> {m.lesson.done}
            </span>
          )}
        </div>
        {checkpoints.length > 0 && (
          <nav aria-label={m.lesson.checkpoints}>
            <ol className="relative -m-1 flex items-center overflow-x-auto p-1">
              {checkpoints.map((c, i) => {
                const state = i < active ? "done" : i === active ? "here" : "todo";
                return (
                  <Fragment key={c.url}>
                    {i > 0 && <li aria-hidden="true" className={cn("h-1 min-w-1 flex-1 sm:min-w-2", i <= active ? "bg-teal-500" : "bg-surface-sunken")} />}
                    <li>
                      <a
                        href={c.url}
                        title={c.title}
                        aria-current={state === "here" ? "location" : undefined}
                        className={cn(
                          "pixel-btn grid size-7 place-items-center font-pixel text-body text-ink sm:size-8",
                          state === "done" ? "bg-sun-400" : state === "here" ? "bg-teal-400" : "bg-surface",
                          isBoss(c) && state === "todo" && "bg-coral-50",
                        )}
                      >
                        {isBoss(c) ? <Sword weight="fill" size={16} aria-hidden="true" /> : state === "done" ? <Star weight="fill" size={14} aria-hidden="true" /> : i + 1}
                        <span className="sr-only">{isBoss(c) ? m.lesson.boss : m.lesson.checkpoint(i + 1)}{c.title}</span>
                      </a>
                    </li>
                  </Fragment>
                );
              })}
            </ol>
          </nav>
        )}
      </div>

      {children}

      <div className={cn("pixel z-20 mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 bg-surface px-4 py-3",
        // Leave the mobile stage and answer controls unobstructed while playing.
        !done && (track === "cyber" || active < 0) ? "md:sticky md:bottom-6" : "sticky bottom-20 md:bottom-6"
      )}>
        <Buddy action={mood} say={mood === "ready" ? m.lesson.go : undefined} interactive className="-my-1 h-11 shrink-0" />
        <p className="flex min-w-36 flex-1 items-baseline gap-2 font-pixel text-body-lg" aria-live="polite">
          <span className="shrink-0 whitespace-nowrap text-secondary">
            {m.lesson.progress(reached, checkpoints.length)}
          </span>
          {/* Once the level is done the buttons need the room, so the section title goes. */}
          {current && !done && <span className="hidden min-w-0 truncate sm:block">{isBoss(current) ? m.lesson.bossHint : current.title}</span>}
        </p>
        {done ? (
          <>
            <span className="flex items-center gap-1.5 whitespace-nowrap font-pixel text-body-lg text-teal-700">
              <CheckCircle weight="fill" size={18} aria-hidden="true" /> {m.lesson.levelDone}
            </span>
            {countdown !== null && target && (
              <>
                <span role="status" className="font-pixel text-body-lg text-secondary">
                  {m.lesson.autoNext(countdown)}
                </span>
                <Button variant="secondary" onClick={() => setCountdown(null)}>
                  {m.lesson.stay}
                </Button>
              </>
            )}
            {next && (
              <Link href={next.href} className={buttonClasses(roadHref ? "secondary" : "primary")}>
                <span aria-hidden="true">▶</span> {m.lesson.nextLevel}
              </Link>
            )}
            {road && roadHref && (
              <Link href={roadHref} className={buttonClasses("primary")}>
                <FlagBanner weight="fill" aria-hidden="true" /> {m.lesson.roadmapNext(t(road.title, locale))}
              </Link>
            )}
          </>
        ) : (
          track === "cyber" ? <a className={buttonClasses("accent","sm")} href="#latihan">{m.exercise.quest}</a> :
          <Button onClick={finish}>
            <span aria-hidden="true">★</span> {m.lesson.finish}
          </Button>
        )}
      </div>
    </>
  );
}
