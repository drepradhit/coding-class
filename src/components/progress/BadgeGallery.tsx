"use client";

import { CheckFat, Flame, type Icon, Lock, Rocket, Skull, Target } from "@phosphor-icons/react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { TrackTile } from "@/components/ui/TrackTile";
import { allBadges } from "@/lib/progress/badges";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";

const FIXED_ICON: Record<string, Icon> = {
  "hello-world": Rocket,
  "latihan-pertama": Target,
  "boss-pertama": Skull,
  "streak-7": Flame,
};

/** Every badge, earned or not, so the locked slots pull you to collect them. */
export function BadgeGallery() {
  const t = useMessages().settings;
  const locale = useLocale();
  const earned = useProgress((s) => s.badges);
  const badges = allBadges(earned, t, locale);
  const got = badges.filter((b) => b.earned).length;

  return (
    <div className="flex flex-col gap-3">
      <p className="font-pixel text-small text-secondary">{t.earnedCount(got, badges.length)}</p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-3">
        {badges.map((b) => {
          const Fixed = FIXED_ICON[b.id];
          return (
            <li
              key={b.id}
              className={cn(
                "pixel flex flex-col items-center gap-1.5 p-2 text-center",
                b.earned ? "bg-surface" : "bg-surface-muted",
              )}
              title={b.earned ? b.label : t.locked}
            >
              <span className={cn("grid size-12 place-items-center", !b.earned && "opacity-30 grayscale")}>
                {b.earned && !Fixed ? (
                  <TrackTile track={b.id.slice(6)} size={44} className="pixel" />
                ) : Fixed ? (
                  <span className={cn("grid size-11 place-items-center border-[3px] border-ink", b.earned ? "bg-sun-400 text-ink" : "bg-surface")}>
                    <Fixed weight="fill" size={22} aria-hidden="true" />
                  </span>
                ) : (
                  <span className="grid size-11 place-items-center border-[3px] border-ink bg-surface">
                    <Lock weight="fill" size={20} aria-hidden="true" />
                  </span>
                )}
              </span>
              <span className={cn("font-pixel text-tiny leading-tight", b.earned ? "text-ink" : "text-secondary")}>
                {b.earned ? b.label : t.locked}
              </span>
              {b.earned && <CheckFat weight="fill" size={12} className="text-teal-600" aria-hidden="true" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
