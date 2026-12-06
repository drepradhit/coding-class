"use client";

import Link from "next/link";
import { Sprite } from "@/components/illustrations/Sprite";
import { useDisplayName } from "@/components/progress/ProfileSummary";
import { buttonClasses } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Panel } from "@/components/ui/Panel";
import { PixelIcon } from "@/components/ui/PixelIcon";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp, levelProgress, XP } from "@/lib/progress/xp";
import { forYou } from "@/lib/recommend";
import { timeAgo } from "@/lib/time";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

/** The dashboard's main moment: the buddy hands you the next quest, beside your real character stats. */
export function DashboardBanner({ lessons }: { lessons: LessonSummary[] }) {
  const name = useDisplayName();
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited);
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak.current);
  const next = forYou(lessons, completed, last?.lessonId ?? null, 1)[0];
  const resumed = !!next && last?.lessonId === next.id;
  const doneCount = Object.keys(completed).length;
  const level = levelFromXp(xp);
  const pct = Math.round(levelProgress(xp) * 100);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <section aria-labelledby="lanjut" className="pixel grid gap-6 bg-surface p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-8">
        <div className="flex flex-col items-center gap-2 self-start">
          <span className="pixel grid size-28 place-items-end justify-center bg-page pt-2">
            <Sprite mood={next ? "idle" : "happy"} className="h-24 w-auto" />
          </span>
          <span className="font-pixel text-small font-bold">Bit</span>
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-pixel text-body-lg text-secondary">
            {!next
              ? `Mantap, ${name}! Semua quest sudah selesai.`
              : resumed
                ? `Hai, ${name}! Kamu terakhir main ${timeAgo(last!.at)}. Lanjut?`
                : doneCount
                  ? `Kerja bagus, ${name}! Quest berikutnya sudah siap.`
                  : `Hai, ${name}! Ini quest pertamamu.`}
          </p>
          <h2 id="lanjut" className="text-h1">
            {next?.title ?? "Tunggu dunia baru dibuka, ya"}
          </h2>
          {next && (
            <>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-secondary">
                <span>
                  {trackMeta(next.track).title} · {next.module} · {next.duration} menit
                </span>
                <span className="inline-flex items-center gap-1 font-pixel font-bold text-sun-700">
                  <PixelIcon name="coin" size={14} />+{XP.lesson} XP
                </span>
              </p>
              <Link href={next.href} className={cn(buttonClasses("primary", "lg"), "w-fit")}>
                <span aria-hidden="true">▶</span> {resumed ? "Lanjutkan materi" : "Mulai materi"}
              </Link>
            </>
          )}
        </div>
      </section>

      <Panel title="Status karakter" tone="sky" aria-label="Status karakter" bodyClassName="flex flex-col gap-5">
        <div className="flex items-end justify-between gap-3">
          <span className="font-pixel">
            <span className="block text-small text-secondary">Level</span>
            <span className="text-display leading-none tabular-nums">
              <CountUp value={level} />
            </span>
          </span>
          <span className="text-right font-pixel text-small text-secondary tabular-nums">{pct}% ke level {level + 1}</span>
        </div>
        <div className="pixel h-4 bg-surface-sunken" aria-hidden="true">
          <span className="block h-full bg-teal-400 shadow-[inset_0_-4px_0_rgb(31_32_64/0.2)]" style={{ width: `${pct}%` }} />
        </div>
        <dl className="grid grid-cols-3 gap-3 font-pixel">
          {[
            { label: "XP", value: xp, icon: <PixelIcon name="coin" size={16} /> },
            { label: "hari streak", value: streak, icon: <PixelIcon name="heart" size={16} /> },
            { label: `/${lessons.length} materi`, value: doneCount, icon: null },
          ].map((s) => (
            <div key={s.label} className="flex flex-col gap-0.5">
              <dd className="flex items-center gap-1.5 text-h2 tabular-nums">
                {s.icon}
                <CountUp value={s.value} />
              </dd>
              <dt className="order-last text-tiny text-secondary">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Panel>
    </div>
  );
}
