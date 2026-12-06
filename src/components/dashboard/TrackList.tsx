"use client";

import Link from "next/link";
import { TrackTile } from "@/components/ui/TrackTile";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

const CHIP = { teal: "bg-teal-50 text-teal-800", coral: "bg-coral-50 text-coral-800", sun: "bg-sun-50 text-sun-700", sky: "bg-sky-50 text-sky-800" };

export function TrackList({ tracks, lessons }: { tracks: { slug: string; title: string }[]; lessons: LessonSummary[] }) {
  const completed = useProgress((s) => s.completedLessons);
  return (
    <ul className="flex flex-col gap-1">
      {tracks.map((t) => {
        const ids = lessons.filter((l) => l.track === t.slug);
        const done = ids.filter((l) => completed[l.id]).length;
        const meta = trackMeta(t.slug);
        return (
          <li key={t.slug}>
            <Link
              href={`/belajar/${t.slug}`}
              className="group flex items-center gap-3 rounded-card p-3 transition-[background-color,box-shadow] duration-150 hover:bg-surface hover:shadow-sm"
            >
              <TrackTile track={t.slug} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-title">{t.title}</span>
                <span className="text-small text-muted tabular-nums">
                  {ids.length ? `${done}/${ids.length} materi selesai` : "Materi sedang ditulis"}
                </span>
              </span>
              <span className={cn("rounded-control px-3 py-1.5 text-tiny font-semibold transition-colors", CHIP[meta.tone], "group-hover:bg-coral-700 group-hover:text-on-dark")}>
                {done ? "Lanjut" : "Buka"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
