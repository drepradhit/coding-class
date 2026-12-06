"use client";

import Link from "next/link";
import { TrackTile } from "@/components/ui/TrackTile";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";
import { forYou, recommendations } from "@/lib/recommend";

export function NextLessons({ lessons }: { lessons: LessonSummary[] }) {
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited);
  const shown = forYou(lessons, completed, last?.lessonId ?? null, 1);
  const items = recommendations(lessons, completed, shown, 4);
  if (!items.length) return <p className="text-small text-secondary">Semua quest yang ada sudah kamu selesaikan.</p>;
  return (
    <ol className="flex flex-col gap-1">
      {items.map((l) => (
        <li key={l.id}>
          <Link href={l.href} className="group flex items-center gap-3 px-2 py-2.5 transition-colors duration-100 hover:bg-surface-muted">
            <span aria-hidden="true" className="w-3 font-pixel text-small text-ink opacity-0 group-hover:opacity-100">
              ▶
            </span>
            <TrackTile track={l.track} size={32} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-small font-semibold">{l.title}</span>
              <span className="block truncate text-tiny text-secondary">
                {l.module} · {l.duration} menit
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
