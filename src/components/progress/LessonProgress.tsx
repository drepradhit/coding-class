"use client";

import { CheckCircle } from "@phosphor-icons/react";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { useToast } from "@/components/ui/Toast";
import { useProgress } from "@/lib/progress/store";

/** Remembers the last opened lesson for "Lanjutkan Belajar". */
export function LessonVisit({ id }: { id: string }) {
  useEffect(() => useProgress.getState().visitLesson(id), [id]);
  return null;
}

export function CompleteLessonButton({
  id,
  trackLessonIds,
}: {
  id: string;
  trackLessonIds: string[];
}) {
  const done = useProgress((s) => !!s.completedLessons[id]);
  const { show } = useToast();
  if (done)
    return (
      <p className="mt-12 flex items-center gap-2 rounded-control bg-success-bg px-5 py-3 text-small font-semibold text-success">
        <CheckCircle weight="fill" size={18} aria-hidden="true" />
        Materi ini sudah kamu selesaikan
      </p>
    );
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-3 rounded-card bg-surface-muted p-5">
      <p className="text-small text-secondary">Sudah paham isi materi ini?</p>
      <Button
        onClick={() => {
          const xp = useProgress.getState().completeLesson(id, trackLessonIds);
          show(
            `Materi selesai +${xp} XP`,
            <CheckCircle weight="fill" aria-hidden="true" />,
          );
        }}
      >
        Tandai selesai
      </Button>
    </div>
  );
}

export function DoneMark({ id }: { id: string }) {
  const done = useProgress((s) => !!s.completedLessons[id]);
  return done ? (
    <CheckCircle
      weight="fill"
      size={16}
      color="var(--success)"
      aria-label="Selesai"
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

export function TrackProgress({
  lessonIds,
  title,
  color,
}: {
  lessonIds: string[];
  title: string;
  color: string;
}) {
  const pct = useTrackPercent(lessonIds);
  return (
    <div className="flex items-center gap-3">
      <ProgressRing
        key={pct}
        value={pct}
        label={`Progres ${title}`}
        color={color}
      />
      <div className="text-small">
        <p className="font-bold">{pct}% selesai</p>
        <p className="text-muted">{title}</p>
      </div>
    </div>
  );
}

export function TrackRing({ lessonIds, title, color }: { lessonIds: string[]; title: string; color: string }) {
  const pct = useTrackPercent(lessonIds);
  return <ProgressRing key={pct} value={pct} label={`Progres ${title}: ${pct}%`} color={color} className="absolute top-6 right-6" />;
}
