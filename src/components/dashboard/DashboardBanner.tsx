"use client";

import { BookOpenText, Fire, Lightning } from "@phosphor-icons/react";
import Link from "next/link";
import { CoderScene } from "@/components/illustrations/CoderScene";
import { buttonClasses } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";
import { forYou } from "@/lib/recommend";
import { timeAgo } from "@/lib/time";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

/** The dashboard's bright moment: where to continue, real progress, and the learner at their desk. */
export function DashboardBanner({ lessons }: { lessons: LessonSummary[] }) {
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited);
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak.current);
  const next = forYou(lessons, completed, last?.lessonId ?? null, 1)[0];
  const resumed = !!next && last?.lessonId === next.id;
  const doneCount = Object.keys(completed).length;

  const stats = [
    { label: "XP", value: xp, Icon: Lightning, chip: "bg-sun-400" },
    { label: "hari streak", value: streak, Icon: Fire, chip: "bg-coral-500" },
    { label: `dari ${lessons.length} materi selesai`, value: doneCount, Icon: BookOpenText, chip: "bg-surface" },
  ];

  return (
    <section aria-labelledby="lanjut" className="relative overflow-hidden rounded-banner bg-teal-400">
      <div className="relative z-10 flex flex-col gap-6 p-6 sm:p-8 lg:max-w-[62%] lg:py-10">
        <div className="flex flex-col gap-2">
          <p className="text-small text-navy">
            {!next ? "Semua materi selesai" : resumed ? `Terakhir dibuka ${timeAgo(last!.at)}` : doneCount ? "Materi berikutnya" : "Mulai dari sini"}
          </p>
          <h2 id="lanjut" className="text-h1 text-navy">
            {next?.title ?? "Kamu sudah menyelesaikan semua materi yang ada"}
          </h2>
          {next && (
            <p className="text-body text-navy">
              {trackMeta(next.track).title} · {next.module} · {next.duration} menit
            </p>
          )}
        </div>
        {next && (
          <Link href={next.href} className={cn(buttonClasses("primary", "lg"), "w-fit bg-navy hover:bg-navy-hover")}>
            {resumed ? "Lanjutkan materi" : "Mulai materi"}
          </Link>
        )}
        <ul className="grid grid-cols-3 gap-3 sm:flex sm:gap-8">
          {stats.map(({ label, value, Icon, chip }) => (
            <li key={label} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-pill text-navy", chip)}>
                <Icon weight="fill" size={20} aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-h3 text-navy tabular-nums">
                  <CountUp value={value} />
                </span>
                <span className="text-tiny text-navy">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      {/* Anchored to the banner floor, clipped by it: part of the card, not floating over the page. */}
      <CoderScene className="pointer-events-none absolute right-0 bottom-0 hidden h-[92%] w-auto lg:block" />
    </section>
  );
}
