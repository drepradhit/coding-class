"use client";

import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { confetti, SHAKE } from "@/components/exercise/feedback";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { BOSS_HEARTS } from "@/lib/boss";
import type { Exercise } from "@/lib/exercise";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";

type Phase = "fight" | "won" | "lost";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * The area boss: your character against a giant bug. A right answer is an attack (the bug loses
 * one HP), a wrong one is the bug's attack (you lose a heart). Beat every round to clear the area.
 */
export function BossFight({ id, rounds, mapHref, nextHref }: { id: string; rounds: Exercise[]; mapHref: string; nextHref?: string }) {
  const t = useMessages().boss;
  const reduce = useReducedMotion();
  const [attempt, setAttempt] = useState(0);
  const [round, setRound] = useState(0);
  const [hearts, setHearts] = useState(BOSS_HEARTS);
  const [hp, setHp] = useState(rounds.length);
  const [phase, setPhase] = useState<Phase>("fight");
  const [gained, setGained] = useState(0);
  const [hero, setHero] = useState<BuddyAction>("ready");
  const [pop, setPop] = useState<{ text: string; key: number; on: "boss" | "hero" } | null>(null);
  const [news, setNews] = useState("");
  const [heroRef, animateHero] = useAnimate<HTMLDivElement>();
  const [bossRef, animateBoss] = useAnimate<HTMLDivElement>();
  const [arenaRef, animateArena] = useAnimate<HTMLDivElement>();
  const busy = useRef(false);
  const top = useRef<HTMLDivElement>(null);

  async function onResult(ok: boolean) {
    if (busy.current || phase !== "fight") return;
    busy.current = true;
    if (ok) {
      const left = hp - 1;
      setHero("happy");
      setPop({ text: t.hit, key: Date.now(), on: "boss" });
      setNews(t.hitNews(left, rounds.length));
      if (!reduce) {
        await animateHero(heroRef.current, { x: [0, 90, 0], rotate: [0, 8, 0] }, { duration: 0.45, ease: "easeInOut" });
        void animateBoss(bossRef.current, { x: [0, 16, -10, 6, 0], opacity: [1, 0.25, 1, 0.25, 1] }, { duration: 0.5 });
      }
      setHp(left);
      await wait(reduce ? 300 : 1100);
      if (left === 0) {
        if (!reduce) await animateBoss(bossRef.current, { rotate: 540, scale: 0, opacity: 0 }, { duration: 0.8, ease: "easeIn" });
        setGained(useProgress.getState().defeatBoss(id));
        setHero("victory");
        setPhase("won");
        void confetti();
      } else {
        setRound((r) => r + 1);
        setHero("ready");
        top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    } else {
      const left = hearts - 1;
      setHero("sad");
      setPop({ text: t.ouch, key: Date.now(), on: "hero" });
      setNews(t.ouchNews(left, BOSS_HEARTS));
      if (!reduce) {
        await animateBoss(bossRef.current, { x: [0, -110, 0], scale: [1, 1.15, 1] }, { duration: 0.45, ease: "easeIn" });
        void animateArena(arenaRef.current, SHAKE, { duration: 0.35 });
      }
      setHearts(left);
      if (left === 0) setPhase("lost");
      else void wait(900).then(() => setHero("ready"));
    }
    busy.current = false;
  }

  function retry() {
    setAttempt((a) => a + 1);
    setRound(0);
    setHearts(BOSS_HEARTS);
    setHp(rounds.length);
    setHero("ready");
    setPop(null);
    setPhase("fight");
    if (bossRef.current) void animateBoss(bossRef.current, { rotate: 0, scale: 1, opacity: 1, x: 0 }, { duration: 0 });
  }

  if (!rounds.length) return <p className="pixel bg-surface p-6">{t.empty}</p>;

  return (
    <div ref={top} className="flex scroll-mt-24 flex-col gap-6">
      <p role="status" className="sr-only">
        {news}
      </p>
      {/* Arena */}
      <div ref={arenaRef} className="pixel relative isolate overflow-hidden bg-sky-50">
        <PixelIcon name="cloud" size={72} className="absolute top-14 left-[12%] -z-10" />
        <PixelIcon name="cloud" size={48} className="absolute top-20 right-[30%] -z-10 opacity-80" />
        <div className="flex items-start justify-between gap-4 p-4">
          <Meter label={t.you} value={hearts} max={BOSS_HEARTS} kind="hearts" />
          <Meter label={t.name} value={hp} max={rounds.length} kind="hp" />
        </div>
        <div className="relative flex h-44 items-end justify-between px-6 sm:h-52 sm:px-16">
          <div ref={heroRef} className="relative">
            <Buddy action={hero} className="h-24 sm:h-28" />
            <Pop pop={pop} on="hero" />
          </div>
          <div ref={bossRef} className="relative">
            <motion.div animate={reduce || phase !== "fight" ? undefined : { y: [0, -8, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}>
              <PixelIcon name="bug" size={128} className="sm:w-40" />
            </motion.div>
            {phase === "fight" && round === 0 && hp === rounds.length && hearts === BOSS_HEARTS && (
              <span className="pixel absolute right-full bottom-full mb-1 w-44 bg-surface px-3 py-1.5 font-pixel text-body-lg text-ink sm:w-56">{t.taunt}</span>
            )}
            <Pop pop={pop} on="boss" />
          </div>
        </div>
        <div aria-hidden="true" className="h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
      </div>

      {phase === "fight" && (
        <div className="flex flex-col gap-2">
          <p className="w-fit bg-ink px-2 font-pixel text-body-lg text-on-dark">{t.round(round + 1, rounds.length)}</p>
          <ExerciseView key={`${attempt}-${round}`} exercise={rounds[round]!} onResult={(ok) => void onResult(ok)} />
        </div>
      )}

      {phase !== "fight" && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className={cn("pixel flex flex-col items-center gap-4 p-8 text-center", phase === "won" ? "bg-sun-50" : "bg-coral-50")}
        >
          <Buddy action={phase === "won" ? "victory" : "sad"} className="h-24" />
          <h2 className="text-h2">{phase === "won" ? t.winTitle : t.loseTitle}</h2>
          <p className="max-w-[46ch]">{phase === "won" ? t.winBody(gained) : t.loseBody}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {phase === "lost" && <Button onClick={retry}>{t.retry}</Button>}
            {phase === "won" && nextHref && (
              <Link href={nextHref} className={buttonClasses("primary", "lg")}>
                <span aria-hidden="true">▶</span> {t.nextArea}
              </Link>
            )}
            <Link href={mapHref} className={buttonClasses("secondary", "lg")}>
              {t.backToMap}
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/** Floating "Kena!" / "Aduh!" over whoever got hit. */
function Pop({ pop, on }: { pop: { text: string; key: number; on: "boss" | "hero" } | null; on: "boss" | "hero" }) {
  return (
    <AnimatePresence>
      {pop?.on === on && (
        <motion.span
          key={pop.key}
          aria-hidden="true"
          className={cn("pixel absolute -top-6 left-1/2 px-2 font-pixel text-h3 whitespace-nowrap text-ink", on === "boss" ? "bg-sun-400" : "bg-coral-400")}
          initial={{ opacity: 0, x: "-50%", y: 0, scale: 0.6 }}
          animate={{ opacity: [0, 1, 1, 0], y: -44, scale: 1.15 }}
          transition={{ duration: 1 }}
        >
          {pop.text}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function Meter({ label, value, max, kind }: { label: string; value: number; max: number; kind: "hearts" | "hp" }) {
  return (
    <div className={cn("pixel flex flex-col gap-1 bg-surface px-3 py-2", kind === "hp" && "items-end")}>
      <span className="font-pixel text-small text-secondary">{label}</span>
      <span className="flex gap-1" aria-label={`${label}: ${value}/${max}`} role="img">
        {Array.from({ length: max }, (_, i) =>
          kind === "hearts" ? (
            <motion.span key={`${i}-${i < value}`} initial={i < value ? false : { scale: 1.8 }} animate={{ scale: 1 }}>
              <PixelIcon name={i < value ? "heart" : "heartEmpty"} size={22} />
            </motion.span>
          ) : (
            <motion.span
              key={`${i}-${i < value}`}
              initial={i < value ? false : { scaleY: 1.8 }}
              animate={{ scaleY: 1 }}
              className={cn("h-4 w-7 border-2 border-ink sm:w-10", i < value ? "bg-coral-500" : "bg-surface-sunken")}
            />
          ),
        )}
      </span>
    </div>
  );
}
