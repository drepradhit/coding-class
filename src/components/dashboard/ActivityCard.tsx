"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { Panel } from "@/components/ui/Panel";
import { activityByDay } from "@/lib/progress/activity";
import { useProgress } from "@/lib/progress/store";

const noop = () => () => {};

export function ActivityCard() {
  const completed = useProgress((s) => s.completedLessons);
  const exercises = useProgress((s) => s.exercises);
  // "Now" only exists on the client; the server renders an empty week.
  const now = useSyncExternalStore(noop, () => new Date().toISOString().slice(0, 13), () => "");
  const days = now ? activityByDay({ completedLessons: completed, exercises }, `${now}:00:00Z`) : [];
  const max = Math.max(1, ...days.map((d) => d.count));
  const total = days.reduce((s, d) => s + d.count, 0);
  const passed = Object.values(exercises).filter((e) => e.status === "passed").length;
  const lessonsDone = Object.keys(completed).length;

  return (
    <div className="flex flex-col gap-3">
      <Panel as="figure" file="aktivitas.log" bodyClassName="flex flex-col gap-4">
        <figcaption className="font-mono text-small text-secondary tabular-nums">
          {total ? `${total} kegiatan belajar dalam 7 hari` : "Belum ada kegiatan dalam 7 hari"}
        </figcaption>
        {/* One cell per day, brighter = more activity; the count is written in the cell so color is not the only signal. */}
        <ol className="grid grid-cols-7 gap-1.5">
          {(days.length ? days : Array.from({ length: 7 }, (_, i) => ({ date: String(i), label: "", count: 0 }))).map((d) => (
            <li key={d.date} className="flex flex-col items-center gap-1.5">
              <span
                className="grid aspect-square w-full place-items-center rounded-[4px] font-mono text-tiny tabular-nums"
                style={{
                  backgroundColor: d.count ? `color-mix(in oklab, var(--teal-500) ${25 + (d.count / max) * 75}%, var(--surface-sunken))` : "var(--surface-sunken)",
                  color: d.count / max > 0.5 ? "var(--text-on-accent)" : "var(--text-secondary)",
                }}
              >
                {d.count || ""}
                <span className="sr-only">{d.count ? " kegiatan" : "tidak ada kegiatan"}</span>
              </span>
              <span className="font-mono text-tiny text-muted">{d.label}</span>
            </li>
          ))}
        </ol>
      </Panel>
      <div className="grid grid-cols-2 gap-3">
        {[
          { href: "/latihan", value: passed, label: "latihan lulus", color: "text-sun-700" },
          { href: "/belajar", value: lessonsDone, label: "materi selesai", color: "text-coral-700" },
        ].map((c) => (
          <Link key={c.href} href={c.href} className="group relative flex flex-col gap-1 rounded-panel border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-muted">
            <span className={`font-mono text-h1 tabular-nums ${c.color}`}>
              <CountUp value={c.value} />
            </span>
            <span className="font-mono text-tiny text-secondary">{c.label}</span>
            <ArrowUpRight weight="bold" size={16} aria-hidden="true" className="absolute top-4 right-4 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </div>
  );
}
