"use client";

import Link from "next/link";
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
  if (!items.length) return <p className="font-mono text-small text-secondary">{"// semua materi yang tersedia sudah kamu selesaikan"}</p>;
  return (
    <ol className="flex flex-col">
      {items.map((l, i) => (
        <li key={l.id}>
          <Link href={l.href} className="group flex items-center gap-3 rounded-control px-2 py-2.5 transition-colors duration-150 hover:bg-surface-muted">
            <span aria-hidden="true" className="w-5 font-mono text-tiny text-muted tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <TrackTile track={l.track} size={32} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-small font-semibold">{l.title}</span>
              <span className="block truncate font-mono text-tiny text-muted">
                {l.module} · {l.duration} menit
              </span>
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "rounded-control px-2 py-1 font-mono text-tiny font-semibold transition-colors",
                i === 0 ? "bg-coral-700 text-on-accent" : "text-muted group-hover:text-primary",
              )}
            >
              mulai ↵
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
