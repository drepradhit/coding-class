"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { activityByDay } from "@/lib/progress/activity";
import { useProgress } from "@/lib/progress/store";

const noop = () => () => {};
const W = 280;
const H = 96;

/** Smooth line through the points (horizontal-tangent cubic segments). */
function smooth(points: [number, number][]) {
  return points.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = points[i - 1]!;
    const mx = (px + x) / 2;
    return `${d} C${mx},${py} ${mx},${y} ${x},${y}`;
  }, "");
}

export function ActivityCard() {
  const completed = useProgress((s) => s.completedLessons);
  const exercises = useProgress((s) => s.exercises);
  // "Now" only exists on the client; the server renders an empty week.
  const now = useSyncExternalStore(noop, () => new Date().toISOString().slice(0, 13), () => "");
  const days = now ? activityByDay({ completedLessons: completed, exercises }, `${now}:00:00Z`) : [];
  const max = Math.max(1, ...days.map((d) => d.count));
  const pts = days.map((d, i): [number, number] => [(i / 6) * W, H - 8 - (d.count / max) * (H - 24)]);
  const total = days.reduce((s, d) => s + d.count, 0);
  const passed = Object.values(exercises).filter((e) => e.status === "passed").length;
  const lessonsDone = Object.keys(completed).length;

  return (
    <div className="flex flex-col gap-3">
      <figure className="flex flex-col gap-3 rounded-panel bg-teal-400 p-5">
        <figcaption>
          <p className="text-title text-navy">Aktivitas 7 hari terakhir</p>
          <p className="text-small text-navy tabular-nums">{total ? `${total} kegiatan belajar minggu ini` : "Belum ada kegiatan minggu ini"}</p>
        </figcaption>
        <svg viewBox={`0 -4 ${W} ${H + 8}`} preserveAspectRatio="none" className="h-24 w-full overflow-visible" role="img" aria-label={days.map((d) => `${d.label} ${d.count}`).join(", ") || "Memuat"}>
          {[0.33, 0.66].map((f) => (
            <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="var(--navy)" strokeOpacity="0.12" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
          ))}
          {pts.length > 0 && (
            <>
              <path d={`${smooth(pts)} L${W},${H} L0,${H} Z`} fill="var(--surface)" fillOpacity="0.35" />
              <path d={smooth(pts)} fill="none" stroke="var(--navy)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </>
          )}
        </svg>
        <ol className="grid grid-cols-7 text-center text-tiny text-navy" aria-hidden="true">
          {days.map((d) => (
            <li key={d.date}>{d.label}</li>
          ))}
        </ol>
      </figure>
      <div className="grid grid-cols-2 gap-3">
        {[
          { href: "/latihan", value: passed, label: "Latihan lulus", bg: "bg-sun-400" },
          { href: "/belajar", value: lessonsDone, label: "Materi selesai", bg: "bg-coral-500" },
        ].map((c) => (
          <Link key={c.href} href={c.href} className={`group relative flex flex-col gap-1 rounded-panel p-5 text-navy ${c.bg}`}>
            <span className="text-h1 tabular-nums">
              <CountUp value={c.value} />
            </span>
            <span className="text-small">{c.label}</span>
            <ArrowUpRight weight="bold" size={18} aria-hidden="true" className="absolute top-5 right-5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </div>
  );
}
