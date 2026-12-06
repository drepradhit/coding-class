"use client";

import { CheckCircle } from "@phosphor-icons/react";
import { useEffect } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { useHydrated, useProgress } from "@/lib/progress/store";

/** Remembers the last opened lesson for "Lanjutkan Belajar". */
export function LessonVisit({ id }: { id: string }) {
  const hydrated = useHydrated();
  // Writing before saved progress loads would persist an empty store over it.
  useEffect(() => {
    if (hydrated) useProgress.getState().visitLesson(id);
  }, [id, hydrated]);
  return null;
}

export function DoneMark({ id }: { id: string }) {
  const m = useMessages();
  const done = useProgress((s) => !!s.completedLessons[id]);
  return done ? (
    <CheckCircle
      weight="fill"
      size={16}
      color="var(--success)"
      aria-label={m.code.done}
      className="shrink-0"
    />
  ) : null;
}

export function useTrackPercent(lessonIds: string[]) {
  const completed = useProgress((s) => s.completedLessons);
  return lessonIds.length
    ? Math.round(
        (lessonIds.filter((id) => completed[id]).length / lessonIds.length) *
          100,
      )
    : 0;
}

/** Pixel progress bar for a track, with the percentage in words. */
export function TrackBar({ lessonIds, title }: { lessonIds: string[]; title: string }) {
  const m = useMessages();
  const pct = useTrackPercent(lessonIds);
  return (
    <div className="flex items-center gap-2 font-pixel text-small">
      <span className="pixel h-3 flex-1 bg-surface-sunken" role="img" aria-label={m.learn.progress(title, pct)}>
        <span className="block h-full bg-teal-400" style={{ width: `${pct}%` }} />
      </span>
      <span className="w-9 text-right tabular-nums">{pct}%</span>
    </div>
  );
}

/** Course header buddy: ready to start, idle mid-way, celebrating when the course is done. */
export function TrackBuddy({ lessonIds }: { lessonIds: string[] }) {
  const pct = useTrackPercent(lessonIds);
  return <Buddy action={pct === 100 ? "victory" : pct === 0 ? "ready" : "idle"} interactive className="h-24 shrink-0 self-end" />;
}
