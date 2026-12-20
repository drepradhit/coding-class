"use client";

import { ArrowClockwise, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { TrackTile } from "@/components/ui/TrackTile";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

export type SlotWorld = { slug: string; title: string };

const ITEM = 76;
const LOOPS = 6;
const REEL_MS = [1500, 2050, 2600];

type Reel = { strip: SlotWorld[]; rest: number };
type Phase = "idle" | "arming" | "spinning" | "done";

const BULBS = ["var(--coral-400)", "var(--sun-400)", "var(--teal-400)", "var(--sky-500)"];

function buildReel(worlds: SlotWorld[], target: SlotWorld, r: number): Reel {
  const copies = LOOPS + r;
  const strip = Array.from({ length: copies }).flatMap(() => worlds);
  strip.push(target);
  return { strip, rest: strip.length - 1 };
}

export function WorldRoulette({ worlds, onClose }: { worlds: SlotWorld[]; onClose: () => void }) {
  const t = useMessages().learn.slot;
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [target, setTarget] = useState<SlotWorld | null>(null);
  const [reels, setReels] = useState<Reel[]>([]);
  const [offset, setOffset] = useState<number[]>([0, 0, 0]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (phase !== "arming") return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setOffset(reels.map((b) => -(b.rest * ITEM)));
        setPhase("spinning");
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [phase, reels]);

  useEffect(() => {
    if (phase !== "spinning") return;
    const tick = window.setInterval(() => playSound("tick"), 100);
    const stops = REEL_MS.map((ms) => window.setTimeout(() => playSound("reelStop"), ms));
    const done = window.setTimeout(() => {
      setPhase("done");
      playSound("jackpot");
    }, Math.max(...REEL_MS) + 220);
    return () => {
      window.clearInterval(tick);
      stops.forEach(window.clearTimeout);
      window.clearTimeout(done);
    };
  }, [phase]);

  function spin() {
    if (phase === "arming" || phase === "spinning" || !worlds.length) return;
    const pick = worlds[Math.floor(Math.random() * worlds.length)]!;
    const built = REEL_MS.map((_, r) => buildReel(worlds, pick, r));
    setTarget(pick);
    setReels(built);
    setOffset(built.map(() => 0));

    if (reduce) {
      setOffset(built.map((b) => -(b.rest * ITEM)));
      setPhase("done");
      playSound("jackpot");
      return;
    }
    setPhase("arming");
  }

  const spinning = phase === "spinning";
  const busy = phase === "arming" || phase === "spinning";
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-ink/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="pixel relative min-w-0 w-full max-w-[560px] bg-page p-4 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="pixel-btn absolute top-3 right-3 grid size-11 cursor-pointer place-items-center bg-surface text-ink hover:bg-surface-muted"
        >
          <X weight="bold" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center gap-1 text-center">
          <h2 className="flex min-h-11 items-center px-12 font-pixel text-h2">{t.title}</h2>
          <p className="max-w-[44ch] text-small text-secondary">{t.lead}</p>
        </div>

        <div className="mt-6 flex items-end justify-center gap-2 sm:gap-4">
          <div className="hidden shrink-0 min-[480px]:block">
            <Buddy action={busy ? "ready" : "wave"} className="h-24 sm:h-28" />
          </div>

          <div
            className="pixel flex shrink-0 flex-col gap-2 bg-ink p-3 max-[380px]:scale-80"
            style={{ boxShadow: "var(--pixel-outline), inset 0 0 0 4px var(--sun-400)" }}
          >
            <div className="flex items-center justify-center gap-2 pb-0.5">
              {BULBS.concat([...BULBS].reverse()).map((c, i) => (
                <span
                  key={i}
                  className={cn("size-2.5 rounded-full", busy && !reduce && "animate-bulb")}
                  style={{ backgroundColor: c, animationDelay: `${i * 90}ms` }}
                />
              ))}
            </div>
            <div className="flex items-stretch gap-2">
              <div className="flex gap-2">
                {reels.length
                  ? reels.map((reel, r) => (
                      <Window key={r}>
                        <div
                          className="flex flex-col"
                          style={{
                            transform: `translateY(${offset[r] ?? 0}px)`,
                            transition: spinning
                              ? `transform ${REEL_MS[r]}ms cubic-bezier(.1,.72,.24,1)`
                              : "none",
                          }}
                        >
                          {reel.strip.map((w, i) => (
                            <Cell key={i} world={w} />
                          ))}
                        </div>
                      </Window>
                    ))
                  : [0, 1, 2].map((r) => (
                      <Window key={r}>
                        <div className="flex h-full items-center justify-center">
                          <span className="font-pixel text-h2 text-ink/25">?</span>
                        </div>
                      </Window>
                    ))}
              </div>
              <Lever down={busy} />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <AnimatePresence mode="wait">
            {phase === "done" && target ? (
              <motion.div
                key="result"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="w-full"
              >
                <span className="pixel flex w-full items-center justify-center bg-sun-400 px-4 py-2 text-center font-pixel text-body-lg text-ink">
                  {t.result(target.title)}
                </span>
              </motion.div>
            ) : (
              <p key="hint" className="font-pixel text-body-lg text-secondary">
                {busy ? t.spinning :" "}
              </p>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap justify-center gap-3">
            {phase === "done" && target ? (
              <>
                <Link href={`/belajar/${target.slug}`} className={buttonClasses("primary", "lg")}>
                  <span aria-hidden="true">▶</span> {t.go}
                </Link>
                <Button variant="secondary" size="lg" onClick={spin}>
                  <ArrowClockwise weight="bold" aria-hidden="true" /> {t.again}
                </Button>
              </>
            ) : (
              <Button variant="accent" size="lg" onClick={spin} disabled={busy}>
                {busy ? t.spinning : t.pull}
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}

function Lever({ down }: { down: boolean }) {
  return (
    <div className="relative flex w-5 shrink-0 flex-col items-center self-stretch" aria-hidden="true">
      <div className="absolute inset-y-1 w-1.5 bg-surface-muted" />
      <motion.div
        className="absolute left-1/2 size-4 -translate-x-1/2 rounded-full border-2 border-ink bg-coral-400"
        animate={{ top: down ? "calc(100% - 20px)" : "0px" }}
        transition={{ type: "spring", stiffness: 500, damping: 26 }}
      />
    </div>
  );
}

function Window({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative overflow-hidden bg-surface"
      style={{ width: ITEM, height: ITEM }}
    >
      {children}
    </div>
  );
}

function Cell({ world }: { world: SlotWorld }) {
  return (
    <div
      className={cn("flex items-center justify-center")}
      style={{ width: ITEM, height: ITEM }}
    >
      <TrackTile track={world.slug} size={52} />
    </div>
  );
}
