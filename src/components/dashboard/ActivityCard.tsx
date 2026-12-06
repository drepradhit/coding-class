"use client";

import { useSyncExternalStore } from "react";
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

  return (
    <Panel as="section" title={<h2 id="log">Log petualangan</h2>} aria-labelledby="log" tone="coral" bodyClassName="flex flex-col gap-4">
      <p className="text-small text-secondary tabular-nums">
        {total ? `${total} kegiatan belajar dalam 7 hari` : "Belum ada kegiatan dalam 7 hari"}
      </p>
      {/* A pixel bar per day; the count is written on top so height is not the only signal. */}
      <ol className="grid h-32 grid-cols-7 items-end gap-2">
        {(days.length ? days : Array.from({ length: 7 }, (_, i) => ({ date: String(i), label: "", count: 0 }))).map((d) => (
          <li key={d.date} className="flex h-full flex-col items-center justify-end gap-1.5">
            <span className="font-pixel text-tiny tabular-nums">{d.count || ""}</span>
            <span
              className={d.count ? "pixel w-full bg-coral-400" : "w-full bg-surface-sunken"}
              style={{ height: d.count ? `${12 + (d.count / max) * 70}%` : "6px" }}
            />
            <span className="font-pixel text-tiny text-secondary">
              {d.label}
              <span className="sr-only">: {d.count} kegiatan</span>
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
