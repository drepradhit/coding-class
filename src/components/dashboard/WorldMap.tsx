"use client";

import { LockSimple, Star } from "@phosphor-icons/react";
import Link from "next/link";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";
import { forYou } from "@/lib/recommend";
import { cn } from "@/lib/utils";

/** Every track is a world and every lesson a level node: stars for done, a blinking cursor for "you are here". */
export function WorldMap({ tracks, lessons }: { tracks: { slug: string; title: string }[]; lessons: LessonSummary[] }) {
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited);
  const here = forYou(lessons, completed, last?.lessonId ?? null, 1)[0]?.id;

  return (
    <ol className="flex flex-col gap-6">
      {tracks.map((t, w) => {
        const levels = lessons.filter((l) => l.track === t.slug);
        const done = levels.filter((l) => completed[l.id]).length;
        return (
          <li key={t.slug} className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3 font-pixel">
              <Link href={`/belajar/${t.slug}`} className="text-title font-bold hover:underline">
                Dunia {w + 1} · {t.title}
              </Link>
              <span className="text-small text-secondary tabular-nums">{levels.length ? `${done}/${levels.length}` : "segera"}</span>
            </div>
            {levels.length === 0 ? (
              <p className="flex items-center gap-2 bg-surface-muted px-3 py-2.5 text-small text-secondary">
                <LockSimple weight="fill" size={16} aria-hidden="true" />
                Dunia ini masih dibangun.
              </p>
            ) : (
              <ol className="flex flex-wrap gap-x-3 gap-y-4 px-1">
                {levels.map((l, i) => {
                  const isDone = !!completed[l.id];
                  const isHere = l.id === here;
                  return (
                    <li key={l.id}>
                      <Link
                        href={l.href}
                        aria-label={`Level ${w + 1}-${i + 1}: ${l.title}${isDone ? ", selesai" : isHere ? ", berikutnya" : ""}`}
                        title={l.title}
                        className={cn(
                          "pixel-btn grid size-10 place-items-center font-pixel text-small font-bold text-ink transition-transform duration-100 hover:-translate-y-0.5",
                          isDone ? "bg-sun-400" : isHere ? "bg-teal-400" : "bg-surface",
                        )}
                      >
                        {isDone ? <Star weight="fill" size={18} aria-hidden="true" /> : isHere ? <span className="animate-blink">▶</span> : i + 1}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            )}
          </li>
        );
      })}
    </ol>
  );
}
