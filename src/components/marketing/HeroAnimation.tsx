"use client";

import { Pause, Play } from "@phosphor-icons/react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Sprite } from "@/components/illustrations/Sprite";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { TrackTile } from "@/components/ui/TrackTile";
import type { Pose } from "@/lib/avatar";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";

const TRACKS = ["html", "css", "javascript", "react", "python"];
const SPACING = 16; // percent of stage width
const FIRST = 50 - ((TRACKS.length - 1) * SPACING) / 2;
const START = FIRST - SPACING / 2;
const BLOCK_INTERVAL_MS = 1250;
const JUMP_MS = 600;
const MARGIN = 12; // wrap after the sprite has fully exited

export function HeroAnimation() {
  const t = useMessages().landing;
  const avatar = useProgress((s) => s.avatar);
  const stage = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [pose, setPose] = useState<Pose>("idle");
  const elapsed = useRef(0);
  const running = visible && !paused;

  useEffect(() => {
    const actor = player.current;
    if (!actor || !running) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number;
    let last = performance.now();
    let previousPose: Pose | undefined;
    let previousScore: number | undefined;

    const tick = (now: number) => {
      elapsed.current += Math.min(64, Math.max(0, now - last));
      last = now;
      const distance = (elapsed.current / BLOCK_INTERVAL_MS) * SPACING;
      const x = ((START + MARGIN + distance) % (100 + 2 * MARGIN)) - MARGIN;
      const index = (x - FIRST) / SPACING;
      const nearest = Math.round(index);
      // Each jump peaks at the center of a block, even when the stage resizes.
      const phase = ((index - nearest) * BLOCK_INTERVAL_MS) / (JUMP_MS / 2);
      const jumping = nearest >= 0 && nearest < TRACKS.length && Math.abs(phase) < 1;
      const height = jumping ? 2 * (1 - phase ** 2) : 0;
      const count = Math.min(TRACKS.length, Math.max(0, Math.floor(index) + 1));
      const stride = Math.floor(elapsed.current / 160);
      const nextPose = jumping ? "point" : stride % 2 ? "walk1" : "walk2";
      actor.style.transform = `translate3d(${x}%, ${-height}rem, 0)`;
      if (count !== previousScore) setScore(count);
      if (nextPose !== previousPose) setPose(nextPose);
      previousScore = count;
      previousPose = nextPose;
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
    <div ref={stage} className="relative">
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
        <span className="tabular-nums">{t.coinsLabel(score, TRACKS.length)}</span>
      </div>

      <div
        aria-hidden="true"
        className={cn("pixel relative h-64 overflow-hidden bg-gradient-to-b from-sky-50 to-surface sm:h-68", !running && "[&_*]:[animation-play-state:paused]")}
      >
        <PixelIcon name="cloud" size={72} className="animate-drift absolute top-5 left-[18%] opacity-90" />
        <PixelIcon name="cloud" size={52} className="animate-drift absolute top-9 right-[12%] [animation-delay:2s]" />

        {TRACKS.map((track, i) => (
          <span key={track} className="absolute bottom-37 -translate-x-1/2 max-[360px]:scale-90 sm:bottom-41" style={{ left: `${FIRST + i * SPACING}%` }}>
            {i < score ? (
              <>
                <span className="animate-coin-pop absolute bottom-full left-1/2 mb-1 motion-reduce:hidden">
                  <PixelIcon name="coin" size={18} />
                </span>
                <span className="pixel animate-block-bump block size-9 bg-dirt shadow-[inset_0_-4px_0_rgb(31_32_64/0.25),inset_0_4px_0_rgb(255_255_255/0.2)]" />
              </>
            ) : (
              <TrackTile track={track} size={36} />
            )}
          </span>
        ))}

        <div className="absolute inset-x-0 bottom-0 h-10 border-t-[3px] border-ink bg-dirt shadow-[inset_0_10px_0_var(--teal-400)]">
          <div ref={player} className="absolute bottom-full w-full" style={{ transform: `translateX(${START}%)` }}>
            <Sprite pose={pose} avatar={avatar} className="block h-20 w-auto -translate-x-1/2 sm:h-24" />
          </div>
        </div>
      </div>
    </div>
  );
}
