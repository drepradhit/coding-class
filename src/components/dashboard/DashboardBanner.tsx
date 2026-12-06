"use client";

import { ArrowRight } from "@phosphor-icons/react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Panel } from "@/components/ui/Panel";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp } from "@/lib/progress/xp";
import { forYou } from "@/lib/recommend";
import { timeAgo } from "@/lib/time";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

/** The dashboard's main moment: a terminal session that tells you what to run next, beside your real progress as JSON. */
export function DashboardBanner({ lessons }: { lessons: LessonSummary[] }) {
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited);
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak.current);
  const next = forYou(lessons, completed, last?.lessonId ?? null, 1)[0];
  const resumed = !!next && last?.lessonId === next.id;
  const doneCount = Object.keys(completed).length;

  const json: [string, React.ReactNode][] = [
    ["level", <CountUp key="l" value={levelFromXp(xp)} />],
    ["xp", <CountUp key="x" value={xp} />],
    ["streak_hari", <CountUp key="s" value={streak} />],
    ["materi_selesai", <CountUp key="m" value={doneCount} />],
    ["total_materi", lessons.length],
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <Panel as="section" file="sesi.sh" aria-labelledby="lanjut" bodyClassName="flex flex-col gap-6 p-6 sm:p-8">
        <p className="font-mono text-small text-muted">
          <span className="text-teal-700">~/coding-class</span> <span className="text-secondary">$</span>{" "}
          {!next ? "selesai --semua" : resumed ? `lanjut  # dibuka ${timeAgo(last!.at)}` : doneCount ? "materi --berikutnya" : "mulai --dari-sini"}
        </p>
        <div className="flex flex-col gap-3">
          <h2 id="lanjut" className="text-display text-[clamp(1.875rem,4vw,2.75rem)]">
            {next?.title ?? "Kamu sudah menyelesaikan semua materi yang ada"}
            <span aria-hidden="true" className="ml-1 inline-block h-[0.8em] w-[0.5em] translate-y-[0.08em] animate-blink bg-teal-700" />
          </h2>
          {next && (
            <p className="font-mono text-small text-secondary">
              <span className="text-muted">{"// "}</span>
              {trackMeta(next.track).title} · {next.module} · {next.duration} menit
            </p>
          )}
        </div>
        {next && (
          <Link href={next.href} className={cn(buttonClasses("primary", "lg"), "w-fit")}>
            {resumed ? "Lanjutkan materi" : "Mulai materi"}
            <ArrowRight weight="bold" size={18} aria-hidden="true" />
          </Link>
        )}
      </Panel>

      <Panel file="progres.json" tone="sun" aria-label="Progres kamu" bodyClassName="font-mono text-body leading-8 p-6">
        <p className="text-muted">{"{"}</p>
        <dl className="pl-5">
          {json.map(([k, v], i) => (
            <div key={k} className="flex flex-wrap gap-x-2">
              <dt className="text-sky-700">&quot;{k}&quot;:</dt>
              <dd className="text-sun-700 tabular-nums">
                {v}
                {i < json.length - 1 && <span className="text-muted">,</span>}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-muted">{"}"}</p>
      </Panel>
    </div>
  );
}
