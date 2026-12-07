"use client";

import { Flag, LockSimple } from "@phosphor-icons/react";
import { animate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { TrackTile } from "@/components/ui/TrackTile";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";
import { snakeSlot } from "./AdventureMap";

/** One course as a stop on the overworld path. `total` is its lesson count; empty means "coming soon". */
export type WorldStop = { slug: string; title: string; href: string; lessonIds: string[]; total: number };

const COLS = 4;
const CELL = "h-32 sm:h-36";
const ROW_GAP = "1.75rem";
const PATH_TODO = "repeating-linear-gradient(var(--dir), var(--ink) 0 6px, transparent 6px 12px)";

function exit(i: number): "right" | "left" | "down" {
  if ((i + 1) % COLS === 0) return "down";
  return Math.floor(i / COLS) % 2 === 0 ? "right" : "left";
}

function Path({ dir, walked }: { dir: "right" | "left" | "down"; walked: boolean }) {
  const pos: CSSProperties =
    dir === "down"
      ? { left: "calc(50% - 2px)", top: 26, width: 4, height: `calc(100% + ${ROW_GAP})` }
      : { [dir === "right" ? "left" : "right"]: "50%", top: 24, height: 4, width: "100%" };
  return (
    <span
      aria-hidden="true"
      className="absolute -z-10"
      style={{ ...pos, background: walked ? "var(--teal-500)" : PATH_TODO.replace("var(--dir)", dir === "down" ? "180deg" : "90deg") }}
    />
  );
}

function spot(box: HTMLElement, node: HTMLElement) {
  const n = node.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  return { x: n.left - b.left + n.width / 2 - 28, y: n.top - b.top - 44 };
}

export function WorldMap({ stops }: { stops: WorldStop[] }) {
  const m = useMessages();
  const w = m.worldMap;
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited?.lessonId);
  const hydrated = useHydrated();
  const router = useRouter();
  const reduce = useReducedMotion();

  const isDone = (s: WorldStop) => s.total > 0 && s.lessonIds.every((id) => completed[id]);
  const lastTrack = last?.split("/")[0];
  // Stand on the course you were last in (if unfinished), else the first open, unfinished course.
  const hereIdx = Math.max(
    0,
    (() => {
      const byLast = stops.findIndex((s) => s.slug === lastTrack && s.total > 0 && !isDone(s));
      if (byLast >= 0) return byLast;
      return stops.findIndex((s) => s.total > 0 && !isDone(s));
    })(),
  );

  const box = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const me = useRef<HTMLDivElement>(null);
  const cur = useRef(hereIdx);
  const [action, setAction] = useState<BuddyAction>("idle");
  const [placed, setPlaced] = useState(false);

  const walk = (from: number, to: number) => {
    if (!box.current || !me.current) return null;
    const idxs = Array.from({ length: Math.abs(to - from) + 1 }, (_, k) => from + Math.sign(to - from || 1) * k);
    const pts = idxs.map((i) => nodes.current[i] && spot(box.current!, nodes.current[i]!)).filter(Boolean) as { x: number; y: number }[];
    if (!pts.length) return null;
    void animate(me.current, pts[0]!, { duration: 0 });
    cur.current = to;
    if (pts.length < 2) return null;
    setAction("carry");
    return animate(me.current, { x: pts.map((p) => p.x), y: pts.map((p) => p.y) }, { duration: Math.min(pts.length * 0.5, 3), ease: "linear" });
  };

  // On mount, drop the buddy at the start and walk to the current course.
  useEffect(() => {
    if (!hydrated || !me.current || !box.current || !nodes.current[hereIdx]) return;
    setPlaced(true);
    if (reduce) {
      void animate(me.current, spot(box.current, nodes.current[hereIdx]!), { duration: 0 });
      cur.current = hereIdx;
      return;
    }
    const anim = walk(0, hereIdx);
    if (anim) anim.then(() => setAction("wave"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, hereIdx]);

  const go = (i: number, href: string) => {
    if (reduce) return router.push(href);
    const anim = walk(cur.current, i);
    if (anim) anim.then(() => router.push(href));
    else router.push(href);
  };

  return (
    <div ref={box} className="pixel relative isolate overflow-hidden bg-page">
      <ol className="grid grid-cols-4 px-2 pt-8 pb-6 sm:px-6" style={{ rowGap: ROW_GAP }}>
        {stops.map((s, i) => {
          const done = isDone(s);
          const here = i === hereIdx;
          const soon = s.total === 0;
          const { row, col } = snakeSlot(i);
          return (
            <li key={s.slug} className={cn("relative flex flex-col items-center gap-1.5 px-1 text-center", CELL)} style={{ gridRow: row, gridColumn: col }}>
              <Path dir={exit(i)} walked={i < hereIdx} />
              <Link
                ref={(el) => {
                  nodes.current[i] = el;
                }}
                href={s.href}
                onClick={(e) => {
                  if (reduce || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  go(i, s.href);
                }}
                aria-label={s.title + (done ? w.done : here ? w.here : soon ? w.soon : "")}
                className={cn(
                  "pixel-btn relative grid size-16 shrink-0 place-items-center transition-transform duration-100 hover:-translate-y-0.5",
                  done ? "bg-sun-400" : here ? "bg-teal-400" : soon ? "bg-surface-muted" : "bg-surface",
                )}
              >
                <TrackTile track={s.slug} size={40} className={cn(soon && "opacity-40 grayscale")} />
                {done && <Flag weight="fill" size={16} className="absolute -top-2 -right-2 text-coral-600" aria-hidden="true" />}
                {soon && <LockSimple weight="fill" size={14} className="absolute -top-2 -right-2 text-ink/40" aria-hidden="true" />}
              </Link>
              <span className={cn("line-clamp-2 bg-page px-1 font-pixel text-tiny leading-tight sm:text-small", here ? "font-bold text-ink" : "text-secondary")}>
                {s.title}
              </span>
            </li>
          );
        })}
      </ol>

      {/* The buddy, walking the overworld. Hidden until placed so it never flashes at 0,0. */}
      <div ref={me} className={cn("pointer-events-none absolute top-0 left-0 z-10", !placed && "opacity-0")} aria-hidden="true">
        <Buddy action={action} className="h-14" />
      </div>

      <div aria-hidden="true" className="h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
    </div>
  );
}
