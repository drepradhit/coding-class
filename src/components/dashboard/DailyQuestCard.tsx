"use client";

import { Fire } from "@phosphor-icons/react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { buttonClasses } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { jakartaDate } from "@/lib/progress/streak";
import { cn } from "@/lib/utils";

const noop = () => () => {};

/** Daily quest: one lesson a day keeps the streak alive. The flame lights up once you're active today. */
export function DailyQuestCard() {
  const t = useMessages().daily;
  const hydrated = useHydrated();
  const streak = useProgress((s) => s.streak);
  // "Now" is client-only, like the activity log, so server and first client render agree.
  const today = useSyncExternalStore(noop, () => jakartaDate(new Date().toISOString()), () => "");
  const doneToday = hydrated && today !== "" && streak.lastActiveDate === today;
  const lit = doneToday || (hydrated && streak.current > 0);

  return (
    <Panel as="section" title={<h2 id="daily">{t.title}</h2>} aria-labelledby="daily" tone="coral" bodyClassName="flex items-center gap-4">
      <span className={cn("pixel grid size-16 shrink-0 place-items-center", lit ? "bg-coral-100" : "bg-surface-muted")}>
        <Fire weight="fill" size={34} aria-hidden="true" className={cn(lit ? "text-coral-500" : "text-ink/25", doneToday && "animate-bob")} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="font-pixel text-h3 tabular-nums">{t.streak(streak.current)}</p>
        {streak.best > 0 && <p className="font-pixel text-small text-secondary">{t.best(streak.best)}</p>}
        <p className="text-small text-secondary">{doneToday ? t.goalDone : streak.current > 0 ? t.goalTodo : t.flameOff}</p>
        {!doneToday && (
          <Link href="/belajar" className={cn(buttonClasses("primary", "sm"), "mt-1.5 w-fit")}>
            {streak.current > 0 ? t.keep : t.cta}
          </Link>
        )}
      </div>
    </Panel>
  );
}
