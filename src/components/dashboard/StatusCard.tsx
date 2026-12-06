"use client";

import Link from "next/link";
import { Buddy } from "@/components/illustrations/Buddy";
import { useDisplayName } from "@/components/progress/ProfileSummary";
import { CountUp } from "@/components/ui/CountUp";
import { Panel } from "@/components/ui/Panel";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp, levelProgress } from "@/lib/progress/xp";

/** Character sheet: who you are and your real numbers. */
export function StatusCard({ totalLessons }: { totalLessons: number }) {
  const name = useDisplayName();
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak.current);
  const done = useProgress((s) => Object.keys(s.completedLessons).length);
  const level = levelFromXp(xp);
  const pct = Math.round(levelProgress(xp) * 100);
  return (
    <Panel as="section" title={<h2 id="status">Status karakter</h2>}
      meta={
        <Link href="/karakter" className="font-pixel text-body-lg underline-offset-4 hover:underline">
          Ubah
          <span className="sr-only"> karakter</span>
        </Link>
      }
      aria-labelledby="status"
      tone="sky" bodyClassName="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="pixel flex size-16 shrink-0 items-end justify-center bg-page">
          <Buddy interactive className="h-14" />
        </span>
        <div className="min-w-0 font-pixel">
          <p className="truncate text-h3">{name}</p>
          <p className="text-body-lg text-secondary">
            Level <CountUp value={level} />
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="pixel h-4 bg-surface-sunken" role="img" aria-label={`${pct}% menuju level ${level + 1}`}>
          <span className="block h-full bg-teal-400 shadow-[inset_0_-4px_0_rgb(31_32_64/0.2)]" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-right font-pixel text-small text-secondary">{pct}% ke level {level + 1}</p>
      </div>
      <dl className="grid grid-cols-3 gap-2 font-pixel">
        {[
          { label: "XP", value: xp, icon: <PixelIcon name="coin" size={16} /> },
          { label: "hari streak", value: streak, icon: <PixelIcon name="heart" size={16} /> },
          { label: `/${totalLessons} level`, value: done, icon: null },
        ].map((s) => (
          <div key={s.label} className="flex flex-col bg-surface-muted px-2.5 py-2">
            <dt className="order-last text-small text-secondary">{s.label}</dt>
            <dd className="flex items-center gap-1.5 text-h2 tabular-nums">
              {s.icon}
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
