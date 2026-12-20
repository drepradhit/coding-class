"use client";

import { ArrowLeft, CheckCircle, FlagBanner, Star, Sword } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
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
  exercises: string[];
  code: string;
  mapHref: string;
  checkpoints: Checkpoint[];
  trackLessonIds: string[];
  next: { href: string; title: string } | null;
  children: ReactNode;
};

const isBoss = (c: Checkpoint) => ["latihan", "exercises"].includes(c.title.trim().toLowerCase());

export function LevelHud({ id, track, exercises, code, mapHref, checkpoints, trackLessonIds, next, children }: LevelHudProps) {
  const [active, setActive] = useState(-1);
  const checkpointList = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = checkpointList.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const link = list.querySelector<HTMLElement>('[aria-current="location"]');
    // Scroll just the checkpoint strip, leaving the reading position intact.
    list.scrollLeft = link ? link.offsetLeft + (link.offsetWidth - list.clientWidth) / 2 : 0;
  }, [active]);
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
  const target = roadHref ?? next?.href;
  const [countdown, setCountdown] = useState<number | null>(null);
  const [mood, setMood] = useState<BuddyAction>("ready");
  useEffect(() => {
    if (mood === "idle") return;
    const t = setTimeout(() => setMood("idle"), mood === "victory" ? 2600 : 1600);
    return () => clearTimeout(t);
  }, [mood]);

  useEffect(() => {
    const els = checkpoints.map((c) => document.getElementById(c.url.slice(1))).filter((el): el is HTMLElement => !!el);
    const update = () => {
      const line = window.innerHeight / 3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? els.length - 1 : els.reduce((a, el, i) => (el.getBoundingClientRect().top < line ? i : a), -1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [checkpoints]);

  const finish = useCallback(() => {
    const xp = useProgress.getState().completeLesson(id, trackLessonIds);
    setMood("victory");
    show(m.lesson.finished(xp), <CheckCircle weight="fill" aria-hidden="true" />);
  }, [id, trackLessonIds, show, m.lesson]);

  useEffect(() => {
    if (!hydrated || exercises.length === 0) return;
    const passed = (s: Progress) => exercises.every((e) => s.exercises[e]?.status === "passed");
    const now = useProgress.getState();
    if (passed(now)) {
      if (!now.completedLessons[id]) now.completeLesson(id, trackLessonIds);
      return;
    }
    return useProgress.subscribe((s) => {
      if (!passed(s) || s.completedLessons[id]) return;
      finish();
      if (track !== "cyber") setCountdown(5);
    });
  }, [hydrated, id, exercises, trackLessonIds, track, finish]);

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
      <div className="sticky top-16 z-20 -mx-4 mb-5 flex flex-col border-b-[3px] border-ink bg-surface px-4 pb-1 sm:-mx-5 sm:px-5 md:mb-8 md:gap-3 md:py-3 lg:-mx-8 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href={mapHref} className="flex items-center gap-1.5 font-pixel text-body-lg text-secondary hover:text-ink max-md:min-h-11">
            <ArrowLeft weight="bold" size={16} aria-hidden="true" /> {m.lesson.map}
          </Link>
          <span className="pixel bg-sun-400 px-2 font-pixel text-body-lg text-ink">{m.lesson.code(code)}</span>
          {!done && checkpoints.length > 0 && (
            <span className="ml-auto font-pixel text-small text-secondary md:hidden">
              {m.lesson.progress(reached, checkpoints.length)}
            </span>
          )}
          {done && (
            <span className="flex items-center gap-1 font-pixel text-body-lg text-teal-700">
              <Star weight="fill" size={16} aria-hidden="true" /> {m.lesson.done}
            </span>
          )}
        </div>
        {checkpoints.length > 0 && (
          <nav aria-label={m.lesson.checkpoints}>
            <ol ref={checkpointList} className="relative -mx-1 flex snap-x items-center overflow-x-auto px-1 md:-my-1 md:py-1">
              {checkpoints.map((c, i) => {
                const state = i < active ? "done" : i === active ? "here" : "todo";
                return (
                  <Fragment key={c.url}>
                    {i > 0 && <li aria-hidden="true" className={cn("h-1 min-w-1 flex-1 md:min-w-2", i <= active ? "bg-teal-500" : "bg-surface-sunken")} />}
                    <li>
                      <a
                        href={c.url}
                        title={c.title}
                        aria-current={state === "here" ? "location" : undefined}
                        className="grid size-11 snap-center place-items-center font-pixel text-body text-ink md:size-8"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "pixel-btn grid size-8 place-items-center",
                            state === "done" ? "bg-sun-400" : state === "here" ? "bg-teal-400" : "bg-surface",
                            isBoss(c) && state === "todo" && "bg-coral-50",
                          )}
                        >
                          {isBoss(c) ? <Sword weight="fill" size={16} aria-hidden="true" /> : state === "done" ? <Star weight="fill" size={14} aria-hidden="true" /> : i + 1}
                        </span>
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

      <div className={cn("pixel z-20 mt-8 flex flex-wrap items-center justify-between gap-x-2 gap-y-3 bg-surface p-2 md:sticky md:bottom-6 md:mt-12 md:gap-x-4 md:px-4 md:py-3",
        countdown !== null && "max-md:sticky max-md:bottom-[calc(4.75rem+env(safe-area-inset-bottom))]"
      )}>
        <Buddy action={mood} say={mood === "ready" ? m.lesson.go : undefined} interactive className="-my-1 h-11 shrink-0 max-sm:hidden" />
        <p className={cn("flex flex-1 items-baseline gap-2 font-pixel text-small sm:min-w-36 sm:text-body-lg", done && "max-md:sr-only")} aria-live="polite">
          <span className="shrink-0 whitespace-nowrap text-secondary">
            {m.lesson.progress(reached, checkpoints.length)}
          </span>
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
          <Button onClick={finish} className="max-sm:px-2">
            <span aria-hidden="true">★</span> {m.lesson.finish}
          </Button>
        )}
      </div>
    </>
  );
}
