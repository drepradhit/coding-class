"use client";

import { CastleTurret, Star } from "@phosphor-icons/react";
import { animate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";

export type MapLevel = { id: string; title: string; href: string; module: string };

const COLS = 4;
// Cell height is fixed so the vertical path between rows is a known length.
const CELL = "h-36 sm:h-40";
const ROW_GAP = "1.5rem";
// Path drawn as dashes; walked segments turn solid grass.
const PATH_TODO = "repeating-linear-gradient(var(--dir), var(--ink) 0 6px, transparent 6px 12px)";

/** Grid slot for step i on a snake path: left→right on even rows, right→left on odd rows. */
export function snakeSlot(i: number) {
  const row = Math.floor(i / COLS);
  const col = i % COLS;
  return { row: row + 1, col: row % 2 === 0 ? col + 1 : COLS - col };
}

/** Where the path leaves step i toward step i+1. */
function exit(i: number): "right" | "left" | "down" {
  if ((i + 1) % COLS === 0) return "down";
  return Math.floor(i / COLS) % 2 === 0 ? "right" : "left";
}

function Path({ dir, walked }: { dir: "right" | "left" | "down"; walked: boolean }) {
  const pos: CSSProperties =
    dir === "down"
      ? { left: "calc(50% - 2px)", top: 28, width: 4, height: `calc(100% + ${ROW_GAP})` }
      : { [dir === "right" ? "left" : "right"]: "50%", top: 26, height: 4, width: "100%" };
  return (
    <span
      aria-hidden="true"
      className="absolute -z-10"
      style={{
        ...pos,
        background: walked ? "var(--teal-500)" : PATH_TODO.replace("var(--dir)", dir === "down" ? "180deg" : "90deg"),
      }}
    />
  );
}

/**
 * One world as a winding path of level nodes. DOM order follows the path, so Tab walks the levels in order.
 * Bit stands on "here": the last visited unfinished level of this world, else its first unfinished one.
 */
export function AdventureMap({ world, levels }: { world: number; levels: MapLevel[] }) {
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited?.lessonId);
  const lastHere = levels.find((l) => l.id === last && !completed[l.id]);
  const here = (lastHere ?? levels.find((l) => !completed[l.id]))?.id;
  const finished = levels.every((l) => completed[l.id]);
  const box = useRef<HTMLDivElement>(null);
  // Node elements in path order; the castle is the last one.
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const at = finished ? levels.length : Math.max(0, levels.findIndex((l) => l.id === here));

  return (
    <div ref={box} className="pixel relative isolate overflow-hidden bg-page">
      <PixelIcon name="cloud" size={72} className="absolute top-6 right-[8%] -z-20" />
      <PixelIcon name="cloud" size={48} className="absolute top-[45%] left-[3%] -z-20 opacity-80" />
      <ol className="grid grid-cols-4 px-2 pt-10 pb-6 sm:px-6" style={{ rowGap: ROW_GAP }}>
        {levels.map((l, i) => {
          const done = !!completed[l.id];
          const isHere = l.id === here;
          const newArea = i === 0 || levels[i - 1]!.module !== l.module;
          const { row, col } = snakeSlot(i);
          return (
            <li key={l.id} className={cn("relative flex flex-col items-center gap-1.5 px-1 text-center", CELL)} style={{ gridRow: row, gridColumn: col }}>
              <Path dir={exit(i)} walked={done} />
              <Link
                ref={(el) => {
                  nodes.current[i] = el;
                }}
                href={l.href}
                aria-label={`Level ${world}-${i + 1}: ${l.title}${done ? ", selesai" : isHere ? ", kamu di sini" : ""}`}
                className={cn(
                  "pixel-btn grid size-14 shrink-0 place-items-center font-pixel text-h3 text-ink transition-transform duration-100 hover:-translate-y-0.5",
                  done ? "bg-sun-400" : isHere ? "bg-teal-400" : "bg-surface",
                )}
              >
                {done ? <Star weight="fill" size={24} aria-hidden="true" /> : isHere ? <span className="animate-blink">▶</span> : i + 1}
              </Link>
              {newArea && (
                <span aria-hidden="true" className="bg-ink px-1.5 font-pixel text-tiny text-on-dark">
                  Area {new Set(levels.slice(0, i + 1).map((x) => x.module)).size}
                </span>
              )}
              <span aria-hidden="true" className={cn("line-clamp-2 bg-page px-1 text-tiny leading-tight sm:text-small", isHere ? "font-semibold text-ink" : "text-secondary")}>
                {l.title}
              </span>
            </li>
          );
        })}
        <li className={cn("relative flex flex-col items-center gap-1.5 text-center", CELL)} style={{ gridRow: snakeSlot(levels.length).row, gridColumn: snakeSlot(levels.length).col }}>
          <span
            ref={(el) => {
              nodes.current[levels.length] = el;
            }}
            className={cn("pixel grid size-14 place-items-center text-ink", finished ? "bg-sun-400" : "bg-surface-sunken")}>
            <CastleTurret weight="fill" size={28} aria-hidden="true" />
          </span>
          <span className="bg-page px-1 font-pixel text-small">{finished ? "Dunia selesai!" : "Finish"}</span>
        </li>
      </ol>
      <Walker world={world} at={at} end={levels.length} fresh={!levels.some((l) => completed[l.id])} box={box} nodes={nodes} />
      <div aria-hidden="true" className="h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
    </div>
  );
}

// Walking more than this many nodes at once gets tedious; longer trips start closer.
const MAX_STEPS = 4;
const STEP_S = 0.55;

/**
 * Your character on the map. It remembers where it stood last time (per world) and walks the path
 * to the current level carrying a laptop, then cheers. Reduced motion: it just stands there.
 */
function Walker({ world, at, end, fresh, box, nodes }: { world: number; at: number; end: number; fresh: boolean; box: RefObject<HTMLDivElement | null>; nodes: RefObject<(HTMLElement | null)[]> }) {
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const me = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const [action, setAction] = useState<BuddyAction>("idle");
  const [say, setSay] = useState<string>();
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    if (!hydrated || !me.current || !box.current) return;
    const el = me.current;
    const spot = (i: number) => {
      const n = nodes.current[i]!.getBoundingClientRect();
      const b = box.current!.getBoundingClientRect();
      // Stand on the node's top-left corner so the node number stays visible.
      return { x: n.left - b.left + n.width / 2 - 37, y: n.top - b.top - 36 };
    };
    const key = `cc-map-pos-${world}`;
    // Read once per mount, so a re-run of this effect (dev Strict Mode, a dep change) still knows the old spot.
    if (start.current === null) {
      try {
        start.current = Number(localStorage.getItem(key) ?? NaN);
      } catch {
        start.current = NaN;
      }
    }
    try {
      localStorage.setItem(key, String(at));
    } catch {}
    const from = start.current;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const cheer = (a: BuddyAction, text?: string) => {
      setAction(a);
      setSay(text);
      if (a !== "victory") timers.push(setTimeout(() => (setAction("idle"), setSay(undefined)), 1800));
    };
    const arrive = () => cheer(at === end ? "victory" : fresh ? "ready" : "idle", fresh && at === 0 ? "Ayo mulai!" : undefined);

    let run: ReturnType<typeof animate> | undefined;
    if (reduce || !(from >= 0 && from < at)) {
      const p = spot(at);
      void animate(el, p, { duration: 0 });
      arrive();
    } else {
      const path = Array.from({ length: at - Math.max(from, at - MAX_STEPS) + 1 }, (_, k) => spot(Math.max(from, at - MAX_STEPS) + k));
      void animate(el, path[0]!, { duration: 0 });
      setAction("carry");
      run = animate(el, { x: path.map((p) => p.x), y: path.map((p) => p.y) }, { duration: STEP_S * (path.length - 1), ease: "linear" });
      void run.then(arrive);
    }
    setPlaced(true);
    const onResize = () => void animate(el, spot(at), { duration: 0 });
    window.addEventListener("resize", onResize);
    return () => {
      run?.stop();
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", onResize);
    };
  }, [hydrated, reduce, world, at, end, fresh, box, nodes]);

  return (
    // Plain div: moved imperatively by animate(), so React re-renders must not own its transform.
    <div ref={me} className="pointer-events-none absolute top-0 left-0 z-10" style={{ opacity: placed ? 1 : 0 }}>
      <Buddy action={action} say={say} interactive className="pointer-events-auto h-10" />
    </div>
  );
}
