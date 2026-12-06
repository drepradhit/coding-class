"use client";

import { DiceFive, FlagBanner } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";

/** Top of the course picker: your character asks where to go, with the roadmap and a random-world roulette. */
export function WorldSelectHero() {
  const m = useMessages().learn;
  const router = useRouter();
  const reduce = useReducedMotion();
  const [rolling, setRolling] = useState(false);

  // Roulette: the highlight hops across open worlds, slowing down, then opens the one it lands on.
  function roll() {
    const cards = [...document.querySelectorAll<HTMLElement>("[data-world]")];
    if (!cards.length) return;
    const pick = Math.floor(Math.random() * cards.length);
    if (reduce) return router.push(`/belajar/${cards[pick]!.dataset.world}`);
    setRolling(true);
    const hops = cards.length * 2 + pick;
    let i = 0;
    const step = () => {
      cards.forEach((c) => c.removeAttribute("data-picked"));
      const card = cards[i % cards.length]!;
      card.dataset.picked = "true";
      card.scrollIntoView({ block: "nearest", behavior: "smooth" });
      if (i === hops) return setTimeout(() => router.push(`/belajar/${card.dataset.world}`), 700);
      i++;
      setTimeout(step, 40 + (i / hops) ** 3 * 260);
    };
    step();
  }

  return (
    <header className="pixel relative isolate flex flex-col gap-5 overflow-hidden bg-sky-50 p-6 sm:flex-row sm:items-end sm:p-8">
      <PixelIcon name="cloud" size={72} className="absolute top-5 right-[10%] -z-10" />
      <PixelIcon name="cloud" size={44} className="absolute top-16 left-[45%] -z-10 opacity-80" />
      <div className="relative flex shrink-0 justify-center pt-16 sm:w-44">
        <Buddy action={rolling ? "walk" : "wave"} say={m.hello} className="h-28" />
      </div>
      <div className="flex flex-1 flex-col gap-3 sm:pb-2">
        <h1 className="text-h1">{m.title}</h1>
        <p className="max-w-[56ch] text-secondary">{m.intro}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/roadmap" className={buttonClasses("primary")}>
            <FlagBanner weight="fill" aria-hidden="true" /> {m.roadmapCta}
          </Link>
          <Button variant="secondary" onClick={roll} disabled={rolling}>
            <DiceFive weight="fill" aria-hidden="true" /> {rolling ? m.rolling : m.random}
          </Button>
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-5 border-t-[3px] border-ink bg-dirt shadow-[inset_0_5px_0_var(--teal-400)]" />
    </header>
  );
}
