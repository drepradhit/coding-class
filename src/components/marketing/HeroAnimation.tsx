"use client";

import { Pause, Play } from "@phosphor-icons/react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Sprite } from "@/components/illustrations/Sprite";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { TrackTile } from "@/components/ui/TrackTile";
import type { Pose } from "@/lib/avatar";
import { bugOffset, BUGS, CRATES, FLAG, GROUND, LOGOS, LOOP_MS, PLATFORMS, playerAt, RUN_MS, START, TILE, WORLD } from "@/lib/hero-level";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";

const WIPE_MS = 320;
const HILLS = [40, 330, 560, 900, 1180, 1500, 1790, 2100];
const CLOUDS = [90, 380, 700, 960, 1290, 1600];
const move = (x: number, y = 0) => `translate3d(${x}px, ${y}px, 0)`;

export function HeroAnimation() {
  const t = useMessages().landing;
  const avatar = useProgress((s) => s.avatar);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const hills = useRef<HTMLDivElement>(null);
  const clouds = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const bugs = useRef<(HTMLSpanElement | null)[]>([]);
  const visible = useInView(stage);
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [squashed, setSquashed] = useState(0);
  const [pose, setPose] = useState<Pose>("idle");
  const [done, setDone] = useState(false);
  const elapsed = useRef(0);
  const running = visible && !paused;

  useEffect(() => {
    if (!running) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number;
    let last = performance.now();

    const tick = (now: number) => {
      elapsed.current += Math.min(64, Math.max(0, now - last));
      last = now;
      const ms = elapsed.current % LOOP_MS;
      const { x, y, air, landed } = playerAt(ms);
      const finished = ms >= RUN_MS;
      const cheer = finished ? Math.abs(Math.sin((ms - RUN_MS) / 130)) * 16 : 0;

      const width = stage.current!.clientWidth;
      const camera = Math.min(WORLD - width, Math.max(0, x - width * 0.35));
      world.current!.style.transform = move(-camera);
      hills.current!.style.transform = move(-camera * 0.4);
      clouds.current!.style.transform = move(-camera * 0.15);
      player.current!.style.transform = move(x, -y - cheer);
      body.current!.style.transform = landed < 110 ? "scale(1.12, 0.88)" : "none";
      BUGS.forEach((bug, i) => {
        if (x < bug.x) bugs.current[i]!.style.transform = move(bugOffset(bug, x));
      });
      // Close at the end of a run and open again at the start of the next one.
      const shut = ms > LOOP_MS - WIPE_MS ? (LOOP_MS - ms) / WIPE_MS : elapsed.current > LOOP_MS && ms < WIPE_MS ? -ms / WIPE_MS : 1;
      wipe.current!.style.transform = `translateX(${shut * 100}%)`;

      setScore(LOGOS.filter((l) => x >= l.x - (l.block ? 0 : 20)).length);
      setSquashed(BUGS.filter((b) => x >= b.x).length);
      setDone(finished);
      setPose(finished ? "happy" : air ? "point" : Math.floor(ms / 150) % 2 ? "walk1" : "walk2");
      frame = requestAnimationFrame(tick);
    };

    function syncMotion() {
      cancelAnimationFrame(frame);
      if (!reduce.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    syncMotion();
    reduce.addEventListener("change", syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change", syncMotion);
    };
  }, [running]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={paused ? t.resumeAnimation : t.pauseAnimation}
        onClick={() => setPaused(!paused)}
        className="absolute -top-2 left-0 z-10 grid size-11 place-items-center text-ink motion-reduce:hidden"
      >
        <span className="grid size-7 place-items-center bg-ink text-on-dark">
          {paused ? <Play weight="fill" aria-hidden="true" /> : <Pause weight="fill" aria-hidden="true" />}
        </span>
      </button>
      <div aria-hidden="true" className="absolute top-0 right-2 z-10 flex items-center gap-1.5 bg-ink px-2.5 py-1 font-pixel text-small text-on-dark">
        <PixelIcon name="coin" size={14} />
        <span className="tabular-nums">{t.coinsLabel(score, LOGOS.length)}</span>
      </div>

      <div
        ref={stage}
        aria-hidden="true"
        className={cn("pixel relative h-72 overflow-hidden bg-gradient-to-b from-sky-50 to-surface", !running && "[&_*]:[animation-play-state:paused]")}
      >
        <div ref={clouds} className="absolute inset-0">
          {CLOUDS.map((x, i) => (
            <span key={x} className="absolute" style={{ left: x, top: 22 + (i % 3) * 20 }}>
              <PixelIcon name="cloud" size={i % 2 ? 52 : 76} className="animate-drift" />
            </span>
          ))}
        </div>
        <div ref={hills} className="absolute inset-0">
          {HILLS.map((x, i) => (
            <span key={x} className="absolute bottom-0 flex flex-col items-center" style={{ left: x }}>
              {(i % 2 ? [40, 90, 130, 160] : [60, 130, 190, 230]).map((w) => (
                <span key={w} className="block h-6 bg-teal-50" style={{ width: w }} />
              ))}
            </span>
          ))}
        </div>

        <div ref={world} className="absolute inset-y-0 left-0" style={{ width: WORLD }}>
          <div className="absolute inset-x-0 bottom-0 h-5 border-t-4 border-sky-50 bg-sky-500" />
          {GROUND.map((g) => (
            <div key={g.x} className="absolute bottom-0 border-t-[3px] border-ink bg-dirt shadow-[inset_3px_0_0_var(--ink),inset_-3px_0_0_var(--ink),inset_0_10px_0_var(--teal-400)]" style={{ left: g.x, width: g.w, height: g.top }} />
          ))}
          {PLATFORMS.map((p) => (
            <div key={p.x} className="pixel absolute h-4 bg-dirt shadow-[inset_0_7px_0_var(--teal-400)]" style={{ left: p.x, width: p.w, bottom: p.top - 16 }} />
          ))}
          {CRATES.map((c) => (
            <div key={`${c.x}-${c.top}`} className="absolute size-10 border-[3px] border-ink bg-sun-400 shadow-[inset_0_0_0_5px_var(--sun-50),inset_0_0_0_7px_var(--dirt)]" style={{ left: c.x, bottom: c.top - 40 }} />
          ))}

          {LOGOS.map(({ track, x, y, block }, i) => (
            <span key={track} className="absolute -translate-x-1/2" style={{ left: x, bottom: y }}>
              {i < score ? (
                <>
                  <span className="animate-coin-pop absolute bottom-full left-1/2 mb-1 motion-reduce:hidden">
                    <PixelIcon name="coin" size={18} />
                  </span>
                  {block && <span className="pixel animate-block-bump block size-9 bg-dirt shadow-[inset_0_-4px_0_rgb(31_32_64/0.25),inset_0_4px_0_rgb(255_255_255/0.2)]" />}
                </>
              ) : (
                <TrackTile track={track} size={TILE} className={block ? undefined : "animate-bob"} />
              )}
            </span>
          ))}

          {BUGS.map((bug, i) => (
            <span key={bug.x} className="absolute" style={{ left: bug.x, bottom: bug.y }}>
              <span ref={(el) => void (bugs.current[i] = el)} className="block">
                <PixelIcon name="bug" size={34} className={cn("block origin-bottom -translate-x-1/2", i < squashed && "scale-y-25 opacity-0 [transition:scale_80ms,opacity_200ms_250ms]")} />
              </span>
              {i < squashed && (
                <span className="animate-coin-pop absolute bottom-28 left-0 font-pixel text-body-lg whitespace-nowrap text-ink [animation-duration:1.2s] motion-reduce:hidden">{t.bugFixed}</span>
              )}
            </span>
          ))}

          <div className="absolute bottom-10 h-40 w-1.5 bg-ink" style={{ left: FLAG }}>
            <span
              className="pixel absolute left-2 bg-sun-400 px-2 py-0.5 font-pixel text-body-lg text-ink transition-[bottom] duration-500"
              style={{ bottom: done ? 118 : 8 }}
            >
              {"</>"}
            </span>
          </div>

          <div ref={player} className="absolute bottom-0 left-0" style={{ transform: move(START.x, -START.y) }}>
            <div ref={body} className="origin-bottom">
              <Sprite pose={pose} avatar={avatar} className="block h-20 w-auto max-w-none -translate-x-1/2" />
            </div>
          </div>
        </div>

        <div ref={wipe} className="absolute inset-0 bg-ink" style={{ transform: "translateX(100%)" }} />
      </div>
    </div>
  );
}
