"use client";

import { ArrowFatUp, CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { TrackTile } from "@/components/ui/TrackTile";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

// Floating logo blocks the buddy jumps into — each one a real track's logo tile.
const BLOCKS = [
  { x: 24, track: "html" },
  { x: 40, track: "css" },
  { x: 56, track: "javascript" },
  { x: 72, track: "react" },
  { x: 87, track: "python" },
] as const;

const START_X = 6;
const SPEED = 0.7; // percent of stage width per frame
const REACH = 7; // percent distance that counts as "under the block"
const JUMP_V = 8.4; // initial jump velocity, px/frame
const GRAVITY = 0.5; // px/frame^2
const HIT_Y = 34; // px off the ground before a jump can smash a block

/**
 * A playable hero stage: walk the buddy with the arrow keys / on-screen pad and jump
 * (↑ or space) to smash the floating logo blocks. Purely for delight — every real action
 * lives in the buttons above it, so nothing here is required to use the site.
 */
export function PlayableHero() {
  const t = useMessages().landing;
  const [x, setX] = useState(START_X);
  const [yOff, setYOff] = useState(0); // px above the ground
  const [facing, setFacing] = useState(1);
  const [walking, setWalking] = useState(false);
  const [airborne, setAirborne] = useState(false);
  const [got, setGot] = useState<boolean[]>(() => BLOCKS.map(() => false));
  const [bumped, setBumped] = useState<number | null>(null); // block index mid-bounce
  const score = got.filter(Boolean).length;
  const cleared = score === BLOCKS.length;

  // Held directions + jump state drive a rAF loop.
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
      // Horizontal
      if (dir.current !== 0) {
        xRef.current = Math.max(2, Math.min(92, xRef.current + dir.current * SPEED));
        setX(xRef.current);
      }
      // Vertical (jump arc)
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

        // Smash a block when rising up into it.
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
            vy.current = Math.min(vy.current, -1.5); // little knock-back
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
      {/* Score + hint, framed like a game HUD. */}
      <div className="absolute -top-2 right-2 z-10 flex items-center gap-1.5 bg-ink px-2.5 py-1 font-pixel text-small text-on-dark">
        <PixelIcon name="coin" size={14} />
        <span className="tabular-nums">{t.coinsLabel(score, BLOCKS.length)}</span>
      </div>

      {/* The stage: sky, floating blocks, ground, and the buddy you move. */}
      <div className="pixel relative h-56 overflow-hidden bg-gradient-to-b from-sky-50 to-surface sm:h-64">
        <PixelIcon name="cloud" size={72} className="animate-drift absolute top-5 left-[18%] opacity-90" />
        <PixelIcon name="cloud" size={52} className="animate-drift absolute top-9 right-[12%] [animation-delay:2s]" />

        {/* Floating logo blocks, hung above head height so the buddy bonks them from below. */}
        {BLOCKS.map((b, i) => (
          <span key={b.track} className="absolute bottom-[138px] -translate-x-1/2" style={{ left: `${b.x}%` }}>
            {/* A coin bursts upward on the hit. */}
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

        {/* Ground strip. The buddy walks along its top edge and jumps from it. */}
        <div className="absolute inset-x-0 bottom-0 h-10 border-t-[3px] border-ink bg-dirt shadow-[inset_0_10px_0_var(--teal-400)]">
          <div
            aria-hidden="true"
            className="absolute bottom-full"
            style={{ left: `${x}%`, transform: `translateX(-50%) translateY(${-yOff}px) scaleX(${facing})` }}
          >
            <Buddy action={cleared ? "victory" : airborne ? "ready" : walking ? "walk" : "idle"} className="h-20 sm:h-24" />
          </div>
        </div>

        {/* Mobile controls. Keyboard covers desktop; these cover touch. */}
        <div className="absolute bottom-2 left-2 flex gap-2 sm:hidden">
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
          className="pixel-btn absolute right-2 bottom-2 grid size-11 touch-none place-items-center bg-sun-400 text-ink sm:hidden"
        >
          <ArrowFatUp weight="bold" size={20} aria-hidden="true" />
        </button>
      </div>

      <p className={cn("mt-2 text-center font-pixel text-small", cleared ? "text-teal-700" : "text-secondary")}>
        {cleared ? t.playCleared : t.playHint}
      </p>
    </div>
  );
}
