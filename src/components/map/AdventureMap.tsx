"use client";

import { CastleTurret, Star } from "@phosphor-icons/react";
import { animate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";

/** `boss`: the area boss node; its id is the boss key. */
export type MapLevel = { id: string; title: string; href: string; module: string; boss?: boolean };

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
  const m = useMessages();
  const lessonsDone = useProgress((s) => s.completedLessons);
  const bosses = useProgress((s) => s.bosses);
  const isDone = (l: MapLevel) => !!(l.boss ? bosses[l.id] : lessonsDone[l.id]);
  const last = useProgress((s) => s.lastVisited?.lessonId);
  const lastHere = levels.find((l) => l.id === last && !isDone(l));
  const here = (lastHere ?? levels.find((l) => !isDone(l)))?.id;
  const finished = levels.every(isDone);
  const box = useRef<HTMLDivElement>(null);
  // Node elements in path order; the castle is the last one.
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const at = finished ? levels.length : Math.max(0, levels.findIndex((l) => l.id === here));
  const router = useRouter();
  const reduce = useReducedMotion();
  const [goal, setGoal] = useState<Goal | null>(null);

  return (
    <div ref={box} className="pixel relative isolate overflow-hidden bg-page">
      <PixelIcon name="cloud" size={72} className="absolute top-6 right-[8%] -z-20" />
      <PixelIcon name="cloud" size={48} className="absolute top-[45%] left-[3%] -z-20 opacity-80" />
      <ol className="grid grid-cols-4 px-2 pt-10 pb-6 sm:px-6" style={{ rowGap: ROW_GAP }}>
        {levels.map((l, i) => {
          const done = isDone(l);
          // Bosses don't take a level number, so numbers match the lesson pages.
          const no = levels.slice(0, i + 1).filter((x) => !x.boss).length;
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
                onClick={(e) => {
                  // New tab, modifier clicks and reduced motion keep the normal link behavior.
                  if (reduce || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  // A second click while walking skips the walk.
                  if (goal) router.push(l.href);
                  else setGoal({ i, href: l.href });
                }}
                aria-label={(l.boss ? l.title : m.map.level(world, no, l.title)) + (done ? m.map.done : isHere ? m.map.here : "")}
                className={cn(
                  "pixel-btn grid size-14 shrink-0 place-items-center font-pixel text-h3 text-ink transition-transform duration-100 hover:-translate-y-0.5",
                  done ? "bg-sun-400" : isHere ? "bg-teal-400" : l.boss ? "bg-coral-400" : "bg-surface",
                )}
              >
                {done ? <Star weight="fill" size={24} aria-hidden="true" /> : isHere ? <span className="animate-blink">▶</span> : l.boss ? <PixelIcon name="bug" size={34} /> : no}
              </Link>
              {newArea && (
                <span aria-hidden="true" className="bg-ink px-1.5 font-pixel text-tiny text-on-dark">
                  {m.map.area(new Set(levels.slice(0, i + 1).map((x) => x.module)).size)}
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
          <span className="bg-page px-1 font-pixel text-small">{finished ? m.map.worldDone : m.map.finish}</span>
        </li>
      </ol>
      <Walker
        world={world}
        at={at}
        end={levels.length}
        fresh={!levels.some(isDone)}
        goal={goal}
        onArrive={(href) => router.push(href)}
        box={box}
        nodes={nodes}
      />
      <div aria-hidden="true" className="h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
    </div>
  );
}

// Seconds per node. Long trips speed up so no walk takes longer than MAX_TRIP_S.
const STEP_S = 0.9;
const MAX_TRIP_S = 3.6;
// Pause on the node ("Ayo!") before the level opens.
const ARRIVE_MS = 500;

/** Node indices walked from `from` to `to`, both ends included, in either direction. */
export function walkPath(from: number, to: number) {
  const dir = to >= from ? 1 : -1;
  return Array.from({ length: Math.abs(to - from) + 1 }, (_, k) => from + dir * k);
}

export const tripSeconds = (steps: number) => Math.min(steps * STEP_S, MAX_TRIP_S);

type Goal = { i: number; href: string };

/** Where the character stands on node i: its top-left corner, so the node number stays visible. */
function spot(box: HTMLElement, node: HTMLElement) {
  const n = node.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  return { x: n.left - b.left + n.width / 2 - 37, y: n.top - b.top - 36 };
}

/**
 * Your character on the map. It remembers where it stood last time (per world) and walks the path
 * to the current level carrying a laptop. Picking a level makes it walk there first, then the level opens.
 * Reduced motion: it just stands there and links open right away.
 */
function Walker({
  world,
  at,
  end,
  fresh,
  goal,
  onArrive,
  box,
  nodes,
}: {
  world: number;
  at: number;
  end: number;
  fresh: boolean;
  goal: Goal | null;
  onArrive: (href: string) => void;
  box: RefObject<HTMLDivElement | null>;
  nodes: RefObject<(HTMLElement | null)[]>;
}) {
  const m = useMessages();
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const me = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  // Node the character stands on (or is walking to).
  const cur = useRef(at);
  const [action, setAction] = useState<BuddyAction>("idle");
  const [say, setSay] = useState<string>();
  const [placed, setPlaced] = useState(false);
  const key = `cc-map-pos-${world}`;
  const remember = (i: number) => {
    try {
      localStorage.setItem(key, String(i));
    } catch {}
  };

  /** Animates along the path; resolves when the character arrives. */
  const walk = (from: number, to: number) => {
    const pts = walkPath(from, to).map((i) => spot(box.current!, nodes.current[i]!));
    void animate(me.current!, pts[0]!, { duration: 0 });
    cur.current = to;
    if (pts.length < 2) return null;
    setAction("carry");
    setSay(undefined);
    return animate(me.current!, { x: pts.map((p) => p.x), y: pts.map((p) => p.y) }, { duration: tripSeconds(pts.length - 1), ease: "linear" });
  };

  // Arrival on the map: walk from where you stood last time to the current level.
  useEffect(() => {
    if (!hydrated || !me.current || !box.current) return;
    // Read once per mount, so a re-run of this effect (dev Strict Mode, a dep change) still knows the old spot.
    if (start.current === null) {
      try {
        start.current = Number(localStorage.getItem(key) ?? NaN);
      } catch {
        start.current = NaN;
      }
    }
    remember(at);
    const from = start.current;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const arrive = () => {
      const a: BuddyAction = at === end ? "victory" : fresh ? "ready" : "idle";
      setAction(a);
      setSay(fresh && at === 0 ? m.map.start : undefined);
      if (a !== "victory") timers.push(setTimeout(() => (setAction("idle"), setSay(undefined)), 1800));
    };
    const run = !reduce && from >= 0 && from < at ? walk(from, at) : walk(at, at);
    if (run) void run.then(arrive);
    else arrive();
    setPlaced(true);
    const onResize = () => void animate(me.current!, spot(box.current!, nodes.current[cur.current]!), { duration: 0 });
    window.addEventListener("resize", onResize);
    return () => {
      run?.stop();
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", onResize);
    };
    // walk/remember only read refs; re-running on their identity would restart the walk every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, reduce, at, end, fresh]);

  // A level was picked: walk there, say "Ayo!", then open it.
  useEffect(() => {
    if (!goal || !me.current || !box.current) return;
    const run = walk(cur.current, goal.i);
    let t: ReturnType<typeof setTimeout> | undefined;
    const go = () => {
      remember(goal.i);
      setAction("ready");
      setSay(m.map.go);
      t = setTimeout(() => onArrive(goal.href), ARRIVE_MS);
    };
    if (run) void run.then(go);
    else go();
    return () => {
      run?.stop();
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goal]);

  return (
    // Plain div: moved imperatively by animate(), so React re-renders must not own its transform.
    <div ref={me} className="pointer-events-none absolute top-0 left-0 z-10" style={{ opacity: placed ? 1 : 0 }}>
      <Buddy action={action} say={say} interactive className="pointer-events-auto h-10" />
    </div>
  );
}
