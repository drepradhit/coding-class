"use client";

import { useMessages } from "@/components/i18n/I18nProvider";
import { CountUp } from "@/components/ui/CountUp";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp, levelProgress } from "@/lib/progress/xp";
import { cn } from "@/lib/utils";

const HEARTS = 5;

/** Game HUD with the learner's real numbers: streak as hearts, XP as coins, level with its bar. */
export function Hud({ className }: { className?: string }) {
  const m = useMessages();
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak.current);
  const level = levelFromXp(xp);
  const pct = Math.round(levelProgress(xp) * 100);
  return (
    <dl className={cn("flex items-center gap-4 font-pixel text-body font-semibold sm:gap-6", className)}>
      <div className="flex items-center gap-1.5">
        <dt className="sr-only">{m.hud.streak}</dt>
        <dd className="flex items-center gap-1">
          {/* Up to five hearts, then the number; screen readers get the sentence. */}
          <span className="hidden items-center gap-0.5 sm:flex">
            {Array.from({ length: HEARTS }, (_, i) => (
              <PixelIcon key={i} name={i < Math.min(streak, HEARTS) ? "heart" : "heartEmpty"} size={16} />
            ))}
          </span>
          <PixelIcon name="heart" size={16} className="sm:hidden" />
          <span className="tabular-nums" aria-hidden="true">
            {streak > HEARTS ? `×${streak}` : <span className="sm:hidden">{streak}</span>}
          </span>
          <span className="sr-only">{m.hud.streakDays(streak)}</span>
        </dd>
      </div>
      <div className="flex items-center gap-1.5">
        <dt className="sr-only">XP</dt>
        <dd className="flex items-center gap-1.5 tabular-nums">
          <PixelIcon name="coin" size={16} />
          <CountUp value={xp} />
          <span className="sr-only">XP</span>
        </dd>
      </div>
      <div className="hidden items-center gap-2 md:flex">
        <dt className="pixel bg-sky-500 px-1.5 text-small text-ink">LV {level}</dt>
        <dd className="pixel h-3 w-24 bg-surface-sunken" role="img" aria-label={m.hud.toLevel(pct, level + 1)}>
          <span className="block h-full bg-teal-400 shadow-[inset_0_-3px_0_rgb(31_32_64/0.2)]" style={{ width: `${pct}%` }} />
        </dd>
      </div>
    </dl>
  );
}
