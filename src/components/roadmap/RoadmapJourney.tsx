"use client";

import { ArrowLeft, ArrowRight, Trophy } from "@phosphor-icons/react";
import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { confetti } from "@/components/exercise/feedback";
import { Rich } from "@/components/exercise/Rich";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { snakeSlot, walkPath } from "@/components/map/AdventureMap";
import { TechIcon } from "@/components/shell/TechIcon";
import { buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { Skeleton } from "@/components/ui/Skeleton";
import { useTypewriter } from "@/components/ui/useTypewriter";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export type StopView = { track: string; title: string; say: string; href: string; lessonIds: string[]; lessonHrefs: string[]; branch: boolean };
export type BranchView = { id: string; title: string; blurb: string; tracks: string[] };
type Props = { slug: string; title: string; question?: string; branches: BranchView[]; routes: Record<string, StopView[]>; optional: StopView[] };

/** The career walkthrough: pick a fork (if the road has one), then walk the road course by course with your character. */
export function RoadmapJourney(p: Props) {
  const hydrated = useHydrated();
  const chosen = useProgress((s) => s.roadmaps[p.slug]);
  const choose = useProgress((s) => s.chooseRoadmap);
  const [picking, setPicking] = useState(false);
  if (!hydrated) return <Skeleton className="h-[480px] w-full" />;
  const hasFork = p.branches.length > 0;
  const branch = hasFork ? p.branches.find((b) => b.id === chosen) : undefined;
  const fork = hasFork && (!branch || picking);
  return (
    <AnimatePresence mode="wait">
      {fork ? (
        <motion.div key="fork" exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.2 }}>
          <Fork
            question={p.question!}
            branches={p.branches}
            current={branch?.id}
            onPick={(id) => {
              choose(p.slug, id);
              setPicking(false);
            }}
          />
        </motion.div>
      ) : (
        <motion.div key={`road-${branch?.id ?? "main"}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <Journey
            title={p.title}
            stops={p.routes[branch?.id ?? "main"]!}
            optional={p.optional}
            branch={branch}
            onChange={hasFork ? () => setPicking(true) : undefined}
            onStart={() => !chosen && choose(p.slug, branch?.id ?? "main")}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CourseIcon({ track, size = 26 }: { track: string; size?: number }) {
  const meta = trackMeta(track, useLocale());
  return meta.icon ? <TechIcon icon={meta.icon} size={size} color={meta.accent} /> : <span className="font-pixel text-h3">&gt;_</span>;
}

/** RPG dialog box: the character's portrait and typed-out words. */
function Dialog({ text, title, action, portrait = true, children }: { text: string; title: string; action: BuddyAction; portrait?: boolean; children?: ReactNode }) {
  const { typed, done } = useTypewriter(text, { delay: 250 });
  return (
    <div className="pixel flex gap-4 bg-surface p-4 sm:p-5">
      {portrait && (
        <span className="hidden shrink-0 items-end sm:flex">
          <Buddy action={done ? action : "wave"} className="h-20" />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <p className="w-fit bg-ink px-2 font-pixel text-body-lg text-on-dark">{title}</p>
        <p role="status" className="min-h-14 text-body-lg">
          <span className="sr-only">{text.replaceAll("`", "")}</span>
          <span aria-hidden="true">
            <Rich text={typed} />
            {!done && <span className="ml-0.5 inline-block animate-blink">▌</span>}
          </span>
        </p>
        {children}
      </div>
    </div>
  );
}

function Fork({ question, branches, current, onPick }: { question: string; branches: BranchView[]; current?: string; onPick: (id: string) => void }) {
  const m = useMessages().roadmap;
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-4">
      <div className="pixel relative isolate flex h-56 items-end justify-center gap-24 overflow-hidden bg-sky-50 sm:h-64">
        <PixelIcon name="cloud" size={72} className="absolute top-6 left-[10%] -z-10" />
        <PixelIcon name="cloud" size={48} className="absolute top-12 right-[14%] -z-10 opacity-80" />
        <motion.div className="mb-8" animate={picked && !reduce ? { y: [0, -30, 0] } : undefined} transition={{ duration: 0.4 }}>
          <Buddy action={picked ? "happy" : "think"} className="h-24" />
        </motion.div>
        {/* Signpost at the fork: one board per branch, swaying. */}
        <div aria-hidden="true" className="relative mb-8 flex flex-col items-center">
          <div className="absolute bottom-10 flex w-max flex-col items-center gap-1.5">
            {branches.slice(0, 3).map((b, i) => (
              <motion.span
                key={b.id}
                className={cn("pixel px-2 font-pixel text-small whitespace-nowrap", i % 2 ? "-translate-x-8 bg-teal-50" : "translate-x-8 bg-sun-50", picked === b.id && "bg-sun-400")}
                style={{ clipPath: i % 2 ? "polygon(10px 0, 100% 0, 100% 100%, 10px 100%, 0 50%)" : "polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)" }}
                animate={reduce ? undefined : { rotate: i % 2 ? [2, -2, 2] : [-2, 2, -2] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
              >
                {i % 2 ? "◀ " : ""}
                {b.title}
                {i % 2 ? "" : " ▶"}
              </motion.span>
            ))}
          </div>
          <span className="h-28 w-3 border-2 border-ink bg-dirt" />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
      </div>
      <Dialog text={question} title={m.guide} action="ready" portrait={false}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {branches.map((b, i) => (
            <motion.li
              key={b.id}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08, type: "spring", stiffness: 400, damping: 24 }}
            >
              <button
                type="button"
                disabled={!!picked}
                onClick={() => {
                  setPicked(b.id);
                  setTimeout(() => onPick(b.id), reduce ? 0 : 500);
                }}
                className={cn(
                  "pixel-btn flex size-full cursor-pointer flex-col items-start gap-2 p-4 text-left transition-transform hover:-translate-y-1",
                  picked === b.id || current === b.id ? "bg-sun-400" : "bg-surface hover:bg-surface-muted",
                )}
              >
                <span className="flex gap-2">
                  {b.tracks.map((t) => (
                    <span key={t} className="pixel grid size-10 place-items-center bg-surface">
                      <CourseIcon track={t} size={22} />
                    </span>
                  ))}
                </span>
                <span className="font-pixel text-h3">{b.title}</span>
                <span className="text-small text-secondary">{b.blurb}</span>
              </button>
            </motion.li>
          ))}
        </ul>
      </Dialog>
    </div>
  );
}

const COLS_PATH = "repeating-linear-gradient(var(--dir), var(--ink) 0 6px, transparent 6px 12px)";
// What pops out of a stop when you arrive, so each stop feels different.
const BURST = ["star", "coin", "note"] as const;
const POSES: BuddyAction[] = ["wave", "think", "ready", "happy"];

function Journey({ title, stops, optional, branch, onChange, onStart }: { title: string; stops: StopView[]; optional: StopView[]; branch?: BranchView; onChange?: () => void; onStart: () => void }) {
  const m = useMessages().roadmap;
  const reduce = useReducedMotion();
  const completed = useProgress((s) => s.completedLessons);
  const done = (s: StopView) => s.lessonIds.length > 0 && s.lessonIds.every((id) => completed[id]);
  const firstOpen = stops.findIndex((s) => !done(s));
  // Coming from a course you just finished (?dari=<track>): start on it, then walk to the next stop by yourself.
  const dari = useSearchParams().get("dari");
  const [from] = useState(() => {
    const i = stops.findIndex((s) => s.track === dari);
    return i >= 0 && i < stops.length - 1 ? i : -1;
  });
  const [at, setAt] = useState(from >= 0 ? from : firstOpen < 0 ? stops.length - 1 : firstOpen);
  const [cleared, setCleared] = useState<string | null>(null);
  const [arrivals, setArrivals] = useState(0);
  const [action, setAction] = useState<BuddyAction>("wave");
  const [placed, setPlaced] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const me = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const cur = useRef(at);
  const run = useRef<ReturnType<typeof animate> | null>(null);
  const last = stops.length - 1;
  const stop = stops[at]!;

  const spot = (i: number) => {
    const n = nodes.current[i]!.getBoundingClientRect();
    const b = box.current!.getBoundingClientRect();
    return { x: n.left - b.left + n.width / 2 - (me.current?.offsetWidth ?? 40) / 2, y: n.top - b.top - 44 };
  };

  // Stand on the current stop; keep standing there when the layout changes size.
  useEffect(() => {
    if (!me.current) return;
    void animate(me.current, spot(cur.current), { duration: 0 });
    setPlaced(true);
    const onResize = () => me.current && void animate(me.current, spot(cur.current), { duration: 0 });
    window.addEventListener("resize", onResize);
    let auto: ReturnType<typeof setTimeout> | undefined;
    if (from >= 0) {
      history.replaceState(null, "", window.location.pathname);
      auto = setTimeout(() => {
        setCleared(stops[from]!.title);
        void go(from + 1);
      }, 900);
    }
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(auto);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once on arrival
  }, []);

  async function go(to: number) {
    if (to < 0 || to > last || to === cur.current || !me.current) return;
    run.current?.stop();
    const pts = walkPath(cur.current, to).map(spot);
    cur.current = to;
    if (reduce) void animate(me.current, pts.at(-1)!, { duration: 0 });
    else {
      setAction("walk");
      run.current = animate(me.current, { x: pts.map((p) => p.x), y: pts.map((p) => p.y) }, { duration: Math.min((pts.length - 1) * 0.45, 2.2), ease: "linear" });
      await run.current;
      if (cur.current !== to) return; // another walk took over
    }
    setAt(to);
    setArrivals((a) => a + 1);
    setAction(to === last ? "victory" : stops[to]!.branch ? "happy" : POSES[to % POSES.length]!);
    if (to === last) void confetti();
  }

  // Arrow keys walk the road (but never while typing somewhere).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, [contenteditable=true]")) return;
      if (e.key === "ArrowRight") void go(cur.current + 1);
      if (e.key === "ArrowLeft") void go(cur.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const base = at === last ? `${stop.say} ${m.finishLine} ${title}!` : stop.say;
  const say = cleared && at === from + 1 ? `${m.cleared(cleared)} ${base}` : base;
  // The primary button starts the course, or picks up at the first level you haven't finished.
  const openAt = stop.lessonIds.findIndex((id) => !completed[id]);
  const started = stop.lessonIds.some((id) => completed[id]);
  const startHref = openAt >= 0 ? (stop.lessonHrefs[openAt] ?? stop.href) : stop.href;
  const startLabel = openAt < 0 && started ? m.openCourse : started ? m.resumeCourse(stop.title) : m.startCourse(stop.title);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {branch && <span className="pixel bg-sun-400 px-2 py-0.5 font-pixel text-body-lg">{m.chosen(branch.title)}</span>}
        {onChange && (
          <button type="button" onClick={onChange} className="cursor-pointer font-pixel text-body-lg underline-offset-4 hover:underline">
            {m.change}
          </button>
        )}
        <span className="ml-auto hidden text-small text-secondary md:block">{m.keys}</span>
      </div>

      <div ref={box} className="pixel relative isolate overflow-hidden bg-page">
        <PixelIcon name="cloud" size={72} className="absolute top-6 right-[8%] -z-20" />
        <PixelIcon name="cloud" size={48} className="absolute top-[50%] left-[4%] -z-20 opacity-80" />
        <ol className="grid grid-cols-4 gap-y-6 px-2 pt-14 pb-6 sm:px-6">
          {stops.map((s, i) => {
            const { row, col } = snakeSlot(i);
            const isDone = done(s);
            const dir = (i + 1) % 4 === 0 ? "down" : row % 2 ? "right" : "left";
            const pos: CSSProperties =
              dir === "down"
                ? { left: "calc(50% - 2px)", top: 30, width: 4, height: "calc(100% + 1.5rem)" }
                : { [dir === "right" ? "left" : "right"]: "50%", top: 28, height: 4, width: "100%" };
            return (
              <li key={s.track} className="relative flex h-36 flex-col items-center gap-1.5 px-1 text-center sm:h-40" style={{ gridRow: row, gridColumn: col }}>
                <span aria-hidden="true" className="absolute -z-10" style={{ ...pos, background: isDone ? "var(--teal-500)" : COLS_PATH.replace("var(--dir)", dir === "down" ? "180deg" : "90deg") }} />
                <button
                  ref={(el) => {
                    nodes.current[i] = el;
                  }}
                  type="button"
                  onClick={() => void go(i)}
                  aria-current={i === at ? "step" : undefined}
                  aria-label={m.stopLabel(i + 1, s.title, isDone ? m.finished : i === at ? m.here : "")}
                  className={cn(
                    "pixel-btn relative grid size-16 cursor-pointer place-items-center transition-transform hover:-translate-y-0.5",
                    isDone ? "bg-sun-400" : i === at ? "bg-teal-400" : "bg-surface",
                  )}
                >
                  <CourseIcon track={s.track} />
                  {isDone && <span className="absolute -top-2 -right-2"><PixelIcon name="star" size={18} /></span>}
                  {i === at && !reduce && <Burst key={arrivals} icon={BURST[at % BURST.length]!} />}
                </button>
                {s.branch && <span aria-hidden="true" className="bg-ink px-1.5 font-pixel text-tiny text-on-dark">{m.yourChoice}</span>}
                <span aria-hidden="true" className={cn("line-clamp-2 bg-page px-1 text-tiny leading-tight sm:text-small", i === at ? "font-semibold" : "text-secondary")}>
                  {s.title}
                </span>
              </li>
            );
          })}
          <li className="flex h-36 flex-col items-center gap-1.5 text-center sm:h-40" style={{ gridRow: snakeSlot(stops.length).row, gridColumn: snakeSlot(stops.length).col }}>
            <span className={cn("pixel grid size-16 place-items-center", stops.every(done) ? "bg-sun-400" : "bg-surface-sunken")}>
              <Trophy weight="fill" size={30} aria-hidden="true" />
            </span>
            <span className="bg-page px-1 font-pixel text-small">{title}</span>
          </li>
        </ol>
        <div ref={me} className="pointer-events-none absolute top-0 left-0 z-10" style={{ opacity: placed ? 1 : 0 }}>
          <Buddy action={action} className="h-11" />
        </div>
        <div aria-hidden="true" className="h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
      </div>

      <Dialog key={at} text={say} title={m.stop(at + 1, stops.length, stop.title)} action={action}>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => void go(at - 1)} disabled={at === 0} className={buttonClasses("secondary")}>
            <ArrowLeft weight="bold" aria-hidden="true" /> {m.prev}
          </button>
          <Link href={startHref} onClick={onStart} className={buttonClasses("primary")}>
            <span aria-hidden="true">▶</span> {startLabel}
          </Link>
          <button type="button" onClick={() => void go(at + 1)} disabled={at === last} className={buttonClasses("secondary")}>
            {m.next} <ArrowRight weight="bold" aria-hidden="true" />
          </button>
        </div>
      </Dialog>

      {optional.length > 0 && (
        <section aria-labelledby="side-quests" className="flex flex-col gap-3">
          <h2 id="side-quests" className="text-h3">
            {m.optional}
          </h2>
          <p className="text-small text-secondary">{m.optionalLead}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {optional.map((s) => (
              <li key={s.track}>
                <Link href={s.href} className="pixel-btn flex items-center gap-3 bg-surface p-3 transition-transform hover:-translate-y-1 hover:bg-surface-muted">
                  <span className="pixel grid size-12 shrink-0 place-items-center bg-page">
                    <CourseIcon track={s.track} />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-pixel text-body-lg">{s.title}</span>
                    <span className="line-clamp-2 text-small text-secondary">{s.say}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/** Icons bursting out of a stop when the character arrives. */
function Burst({ icon }: { icon: (typeof BURST)[number] }) {
  return Array.from({ length: 6 }, (_, k) => {
    const a = (k / 6) * Math.PI * 2;
    return (
      <motion.span
        key={k}
        aria-hidden="true"
        className="pointer-events-none absolute"
        initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
        animate={{ x: Math.cos(a) * 46, y: Math.sin(a) * 46, opacity: 0, scale: 1.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <PixelIcon name={icon} size={14} />
      </motion.span>
    );
  });
}
