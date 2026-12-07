"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const COIN_X = [20, 36, 52, 68, 84];
const START_X = 6;
const SPEED = 0.7; // percent of stage width per frame
const REACH = 5; // percent distance that counts as "picked up"

/**
 * A playable hero stage: walk the buddy along the ground with the arrow keys or the
 * on-screen pad and collect the coins. Purely for delight — every real action lives in
 * the buttons above it, so nothing here is required to use the site.
 */
export function PlayableHero() {
  const t = useMessages().landing;
  const [x, setX] = useState(START_X);
  const [facing, setFacing] = useState(1);
  const [walking, setWalking] = useState(false);
  const [got, setGot] = useState<boolean[]>(() => COIN_X.map(() => false));
  const score = got.filter(Boolean).length;
  const cleared = score === COIN_X.length;

  // Held directions drive a rAF loop; -1 left, +1 right.
  const dir = useRef(0);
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

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") { press(-1); e.preventDefault(); }
      if (e.key === "ArrowRight" || e.key === "d") { press(1); e.preventDefault(); }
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
  }, [press, release]);

  useEffect(() => {
    const step = () => {
      if (dir.current !== 0) {
        setX((prev) => {
          const next = Math.max(2, Math.min(92, prev + dir.current * SPEED));
          setGot((g) => {
            let changed = false;
            const out = g.map((hit, i) => {
              if (!hit && Math.abs(COIN_X[i]! - next) < REACH) { changed = true; return true; }
              return hit;
            });
            if (changed) playSound("coin");
            return changed ? out : g;
          });
          return next;
        });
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
        <span className="tabular-nums">{t.coinsLabel(score, COIN_X.length)}</span>
      </div>

      {/* The stage: sky, ground, coins, and the buddy you move. */}
      <div className="pixel relative h-40 overflow-hidden bg-gradient-to-b from-sky-50 to-surface sm:h-48">
        <PixelIcon name="cloud" size={72} className="animate-drift absolute top-5 left-[18%] opacity-90" />
        <PixelIcon name="cloud" size={52} className="animate-drift absolute top-9 right-[12%] [animation-delay:2s]" />

        {/* Ground strip. Coins rest on it; the buddy walks along its top edge. */}
        <div className="absolute inset-x-0 bottom-0 h-10 border-t-[3px] border-ink bg-dirt shadow-[inset_0_10px_0_var(--teal-400)]">
          {COIN_X.map((cx, i) =>
            got[i] ? null : (
              <span
                key={cx}
                className="animate-bob absolute bottom-full mb-1 -translate-x-1/2"
                style={{ left: `${cx}%`, animationDelay: `${i * 0.25}s` }}
              >
                <PixelIcon name="coin" size={20} />
              </span>
            ),
          )}
          <div
            aria-hidden="true"
            className="absolute bottom-full"
            style={{ left: `${x}%`, transform: `translateX(-50%) scaleX(${facing})` }}
          >
            <Buddy action={cleared ? "victory" : walking ? "walk" : "idle"} className="h-20 sm:h-24" />
          </div>
        </div>

        {/* Mobile walk pad. Keyboard covers desktop; this covers touch. */}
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
      </div>

      <p className={cn("mt-2 text-center font-pixel text-small", cleared ? "text-teal-700" : "text-secondary")}>
        {cleared ? t.playCleared : t.playHint}
      </p>
    </div>
  );
}
