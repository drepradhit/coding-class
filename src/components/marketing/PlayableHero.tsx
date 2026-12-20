"use client";

import { ArrowFatUp, CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { TrackTile } from "@/components/ui/TrackTile";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const BLOCKS = [
  { x: 24, track: "html" },
  { x: 40, track: "css" },
  { x: 56, track: "javascript" },
  { x: 72, track: "react" },
  { x: 87, track: "python" },
] as const;

const START_X = 6;
const SPEED = 0.7;
const REACH = 7;
const JUMP_V = 8.4;
const GRAVITY = 0.5;
const HIT_Y = 34;

export function PlayableHero() {
  const t = useMessages().landing;
  const [x, setX] = useState(START_X);
  const [yOff, setYOff] = useState(0);
  const [facing, setFacing] = useState(1);
  const [walking, setWalking] = useState(false);
  const [airborne, setAirborne] = useState(false);
  const [got, setGot] = useState<boolean[]>(() => BLOCKS.map(() => false));
  const [bumped, setBumped] = useState<number | null>(null);
  const score = got.filter(Boolean).length;
  const cleared = score === BLOCKS.length;

  const dir = useRef(0);
  const vy = useRef(0);
  const grounded = useRef(true);
  const xRef = useRef(START_X);
  const yRef = useRef(0);
  const gotRef = useRef<boolean[]>(BLOCKS.map(() => false));
  const frame = useRef(0);

  const press = useCallback((d: number) => {
    dir.current = d;
    setFacing(d);
    setWalking(true);
  }, []);
  const release = useCallback((d: number) => {
    if (dir.current === d) {
      dir.current = 0;
      setWalking(false);
    }
  }, []);
  const jump = useCallback(() => {
    if (grounded.current) {
      grounded.current = false;
      vy.current = JUMP_V;
      setAirborne(true);
      playSound("jump");
    }
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") { press(-1); e.preventDefault(); }
      if (e.key === "ArrowRight" || e.key === "d") { press(1); e.preventDefault(); }
      if (e.key === "ArrowUp" || e.key === "w" || e.key === " ") { jump(); e.preventDefault(); }
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") release(-1);
      if (e.key === "ArrowRight" || e.key === "d") release(1);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [press, release, jump]);

  useEffect(() => {
    const step = () => {
      if (dir.current !== 0) {
        xRef.current = Math.max(2, Math.min(92, xRef.current + dir.current * SPEED));
        setX(xRef.current);
      }
      if (!grounded.current) {
        yRef.current += vy.current;
        vy.current -= GRAVITY;
        if (yRef.current <= 0) {
          yRef.current = 0;
          vy.current = 0;
          grounded.current = true;
          setAirborne(false);
        }
        setYOff(yRef.current);

        if (yRef.current > HIT_Y) {
          let hitIndex = -1;
          const out = gotRef.current.map((hit, i) => {
            if (!hit && Math.abs(BLOCKS[i]!.x - xRef.current) < REACH) { hitIndex = i; return true; }
            return hit;
          });
          if (hitIndex >= 0) {
            gotRef.current = out;
            setGot(out);
            setBumped(hitIndex);
            setTimeout(() => setBumped((b) => (b === hitIndex ? null : b)), 220);
            vy.current = Math.min(vy.current, -1.5);
            playSound("coin");
          }
        }
      }
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  return (
    <div className="relative">
      <div className="absolute -top-2 right-2 z-10 flex items-center gap-1.5 bg-ink px-2.5 py-1 font-pixel text-small text-on-dark">
        <PixelIcon name="coin" size={14} />
        <span className="tabular-nums">{t.coinsLabel(score, BLOCKS.length)}</span>
      </div>

      <div className="pixel relative h-56 overflow-hidden bg-gradient-to-b from-sky-50 to-surface sm:h-64">
        <PixelIcon name="cloud" size={72} className="animate-drift absolute top-5 left-[18%] opacity-90" />
        <PixelIcon name="cloud" size={52} className="animate-drift absolute top-9 right-[12%] [animation-delay:2s]" />

        {BLOCKS.map((b, i) => (
          <span key={b.track} className="absolute bottom-[138px] -translate-x-1/2 max-[360px]:scale-90" style={{ left: `${b.x}%` }}>
            {bumped === i && (
              <span aria-hidden="true" className="animate-coin-pop absolute bottom-full left-1/2 mb-1">
                <PixelIcon name="coin" size={18} />
              </span>
            )}
            {got[i] ? (
              <span aria-hidden="true" className="pixel grid size-9 place-items-center bg-dirt text-on-dark shadow-[inset_0_-4px_0_rgb(31_32_64/0.25),inset_0_4px_0_rgb(255_255_255/0.2)]" />
            ) : (
              <span className={cn("block", bumped === i ? "animate-block-bump" : "animate-bob")} style={{ animationDelay: bumped === i ? undefined : `${i * 0.25}s` }}>
                <TrackTile track={b.track} size={36} />
              </span>
            )}
          </span>
        ))}

        <div className="absolute inset-x-0 bottom-0 h-10 border-t-[3px] border-ink bg-dirt shadow-[inset_0_10px_0_var(--teal-400)]">
          <div
            aria-hidden="true"
            className="absolute bottom-full"
            style={{ left: `clamp(2rem, ${x}%, 100% - 2rem)`, transform: `translateX(-50%) translateY(${-yOff}px) scaleX(${facing})` }}
          >
            <Buddy action={cleared ? "victory" : airborne ? "ready" : walking ? "walk" : "idle"} className="h-20 sm:h-24" />
          </div>
        </div>

        <div className="absolute bottom-2 left-2 flex gap-3 sm:hidden sm:pointer-coarse:flex">
          {([[-1, CaretLeft, t.walkLeft], [1, CaretRight, t.walkRight]] as const).map(([d, Icon, label]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onPointerDown={(e) => { e.preventDefault(); press(d); }}
              onPointerUp={() => release(d)}
              onPointerLeave={() => release(d)}
              onPointerCancel={() => release(d)}
              className="pixel-btn grid size-11 touch-none place-items-center bg-surface text-ink active:bg-sun-400"
            >
              <Icon weight="bold" size={20} aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={t.jump}
          onPointerDown={(e) => { e.preventDefault(); jump(); }}
          className="pixel-btn absolute right-2 bottom-2 grid size-11 touch-none place-items-center bg-sun-400 text-ink sm:hidden sm:pointer-coarse:grid"
        >
          <ArrowFatUp weight="bold" size={20} aria-hidden="true" />
        </button>
      </div>

      <p className={cn("mt-2 text-center font-pixel text-small", cleared ? "text-teal-700" : "text-secondary")}>
        {cleared ? t.playCleared : (
          <>
            <span className="sm:hidden sm:pointer-coarse:inline">{t.touchHint}</span>
            <span className="hidden sm:pointer-fine:inline">{t.playHint}</span>
          </>
        )}
      </p>
    </div>
  );
}
