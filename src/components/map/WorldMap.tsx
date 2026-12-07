"use client";

import { Flag, LockSimple } from "@phosphor-icons/react";
import { animate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { TrackTile } from "@/components/ui/TrackTile";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";
import { snakeSlot } from "./AdventureMap";

/** One course as a stop on the overworld path. `total` is its lesson count; empty means "coming soon". */
export type WorldStop = { slug: string; title: string; href: string; lessonIds: string[]; total: number };

const COLS = 4;
const CELL = "h-40 sm:h-44";
const ROW_GAP = "3.5rem";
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

// Buddy stands on top of the node: its feet rest on the node's top edge, centred.
function spot(box: HTMLElement, node: HTMLElement) {
  const n = node.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  return { x: n.left - b.left + n.width / 2 - 19, y: n.top - b.top - 46 };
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
    <div ref={box} className="pixel relative isolate overflow-hidden bg-gradient-to-b from-sky-50 to-page">
      {/* Overworld scenery: drifting clouds, twinkling stars, rolling hills. Purely decorative. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <PixelIcon name="cloud" size={76} className="animate-drift absolute top-6 left-[12%] opacity-90" />
        <PixelIcon name="cloud" size={52} className="animate-drift absolute top-16 right-[10%] opacity-80 [animation-delay:2.5s]" />
        <PixelIcon name="cloud" size={60} className="animate-drift absolute top-[42%] left-[6%] opacity-70 [animation-delay:4s]" />
        <PixelIcon name="star" size={18} className="animate-bob absolute top-10 right-[28%] opacity-80" />
        <PixelIcon name="star" size={14} className="animate-bob absolute top-[30%] left-[40%] opacity-70 [animation-delay:0.8s]" />
        <PixelIcon name="star" size={16} className="animate-bob absolute top-[58%] right-[18%] opacity-70 [animation-delay:1.4s]" />
        {/* Rolling hills sitting on the ground band. */}
        <div className="absolute inset-x-0 bottom-8 flex items-end justify-around">
          <span className="size-24 translate-y-10 rounded-t-full bg-teal-400/40" />
          <span className="size-32 translate-y-14 rounded-t-full bg-teal-400/30" />
          <span className="size-20 translate-y-8 rounded-t-full bg-teal-400/40" />
        </div>
      </div>

      <ol className="grid grid-cols-4 px-2 pt-8 pb-6 sm:px-6" style={{ rowGap: ROW_GAP }}>
        {stops.map((s, i) => {
          const done = isDone(s);
          const here = i === hereIdx;
          const soon = s.total === 0;
          const { row, col } = snakeSlot(i);
          return (
            <li key={s.slug} className={cn("relative flex flex-col items-center gap-1.5 px-1 text-center", CELL)} style={{ gridRow: row, gridColumn: col }}>
              <Path dir={exit(i)} walked={i < hereIdx} />
              {/* Grounding shadow so each stop reads as standing on the map, not floating. */}
              <span aria-hidden="true" className="absolute top-[52px] h-2.5 w-14 rounded-[50%] bg-ink/20 blur-[1px]" />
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
                  "pixel-btn relative grid size-16 shrink-0 place-items-center transition-transform duration-100 hover:-translate-y-1",
                  here && "animate-bob",
                )}
                style={{ backgroundColor: `var(--${trackMeta(s.slug).tone}-${done ? 400 : soon ? 50 : here ? 400 : 50})` }}
              >
                <TrackTile track={s.slug} size={38} className={cn(soon && "opacity-40 grayscale")} />
                {done && <Flag weight="fill" size={16} className="absolute -top-2 -right-2 text-coral-600" aria-hidden="true" />}
                {here && <PixelIcon name="star" size={16} className="absolute -top-2.5 -left-2.5" />}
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
        <Buddy action={action} className="h-12" />
      </div>

      <div aria-hidden="true" className="relative h-9 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-500),inset_0_12px_0_var(--teal-400)]">
        {/* Little tufts of grass along the horizon. */}
        <div className="absolute -top-1 right-0 left-0 flex justify-around px-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-2.5 w-1 rounded-t-sm bg-teal-600" style={{ transform: `rotate(${(i % 2 ? 8 : -8)}deg)` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
