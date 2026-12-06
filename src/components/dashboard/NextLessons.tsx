"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { TrackTile } from "@/components/ui/TrackTile";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";
import { forYou, recommendations } from "@/lib/recommend";
import { cn } from "@/lib/utils";

export function NextLessons({ lessons }: { lessons: LessonSummary[] }) {
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited);
  const shown = forYou(lessons, completed, last?.lessonId ?? null, 1);
  const items = recommendations(lessons, completed, shown, 4);
  if (!items.length) return <p className="rounded-card bg-surface-muted p-5 text-small text-secondary">Semua materi yang tersedia sudah kamu selesaikan.</p>;
  return (
    <ul className="flex flex-col gap-1">
      {items.map((l, i) => (
        <li key={l.id} className="flex items-center gap-3 rounded-card p-3">
          <TrackTile track={l.track} size={40} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-small font-semibold">{l.title}</span>
            <span className="block truncate text-tiny text-muted">
              {l.module} · {l.duration} menit
            </span>
          </span>
          <Link href={l.href} aria-label={`Mulai ${l.title}`} className={cn(buttonClasses(i === 0 ? "accent" : "secondary", "sm"), "h-8 px-3 text-tiny")}>
            Mulai
          </Link>
        </li>
      ))}
    </ul>
  );
}
