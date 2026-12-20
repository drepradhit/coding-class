"use client";

import { DiceFive, FlagBanner } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { WorldRoulette, type SlotWorld } from "@/components/lesson/WorldRoulette";
import { Button, buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";

export function WorldSelectHero({ worlds }: { worlds: SlotWorld[] }) {
  const { learn: m, nav } = useMessages();
  const [rolling, setRolling] = useState(false);

  return (
    <header className="pixel relative isolate grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-3 overflow-hidden bg-sky-50 px-4 pt-4 pb-10 sm:flex sm:items-end sm:gap-5 sm:p-8">
      <PixelIcon name="cloud" size={72} className="absolute top-5 right-[10%] -z-10" />
      <PixelIcon name="cloud" size={44} className="absolute top-16 left-[45%] -z-10 opacity-80" />
      <div className="relative flex shrink-0 justify-center max-sm:col-start-2 max-sm:row-start-1 sm:w-44 sm:pt-16">
        <Buddy action="wave" say={m.hello} className="h-16 max-sm:[&>span.absolute]:hidden sm:h-28" />
      </div>
      <div className="contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-col sm:gap-3 sm:pb-2">
        <h1 className="text-h1 max-sm:col-start-1 max-sm:row-start-1">{m.title}</h1>
        <p className="col-span-full max-w-[56ch] text-secondary">{m.intro}</p>
        <div className="col-span-full grid gap-3 pt-1 max-sm:[&>a]:px-2 sm:flex sm:flex-wrap">
          <Link href="/roadmap" className={buttonClasses("primary")}>
            <FlagBanner weight="fill" aria-hidden="true" />
            <span className="sm:hidden">{nav.roadmap}</span>
            <span className="hidden sm:inline">{m.roadmapCta}</span>
          </Link>
          <Button variant="secondary" onClick={() => setRolling(true)} disabled={!worlds.length}>
            <DiceFive weight="fill" aria-hidden="true" /> {m.random}
          </Button>
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-5 border-t-[3px] border-ink bg-dirt shadow-[inset_0_5px_0_var(--teal-400)]" />
      {rolling && <WorldRoulette worlds={worlds} onClose={() => setRolling(false)} />}
    </header>
  );
}
