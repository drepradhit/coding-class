"use client";

import Link from "next/link";
import { TrackTile } from "@/components/ui/TrackTile";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";

const CELLS = 10;

/** Progress drawn as a terminal bar, e.g. ■■■□□□□□□□. */
function bar(done: number, total: number) {
  const n = total ? Math.round((done / total) * CELLS) : 0;
  return { on: "■".repeat(n), off: "□".repeat(CELLS - n) };
}

export function TrackList({ tracks, lessons }: { tracks: { slug: string; title: string }[]; lessons: LessonSummary[] }) {
  const completed = useProgress((s) => s.completedLessons);
  return (
    <ul className="flex flex-col">
      {tracks.map((t) => {
        const ids = lessons.filter((l) => l.track === t.slug);
        const done = ids.filter((l) => completed[l.id]).length;
        const b = bar(done, ids.length);
        return (
          <li key={t.slug}>
            <Link href={`/belajar/${t.slug}`} className="group flex items-center gap-3 rounded-control px-2 py-2.5 transition-colors duration-150 hover:bg-surface-muted">
              <TrackTile track={t.slug} size={36} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-mono text-small font-semibold">{t.slug}/</span>
                {ids.length ? (
                  <span className="flex items-center gap-2 font-mono text-tiny text-muted tabular-nums">
                    <span aria-hidden="true" className="tracking-[0.08em]">
                      <span className="text-teal-700">{b.on}</span>
                      {b.off}
                    </span>
                    <span>
                      {done}/{ids.length}
                      <span className="sr-only"> materi selesai</span>
                    </span>
                  </span>
                ) : (
                  <span className="font-mono text-tiny text-muted">{"// sedang ditulis"}</span>
                )}
              </span>
              <span aria-hidden="true" className="font-mono text-small text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-teal-700">
                →
              </span>
              <span className="sr-only">{done ? `Lanjut ${t.title}` : `Buka ${t.title}`}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
