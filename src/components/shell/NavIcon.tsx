"use client";

import { CastleTurret, GameController, GearSix, MapTrifold, Scroll, Signpost, Sword, Trophy, UserCircle } from "@phosphor-icons/react";
import { Sprite } from "@/components/illustrations/Sprite";
import { useProgress } from "@/lib/progress/store";
import type { NavIconName } from "./nav";

const ICONS = {
  // Game-world stand-ins: home base, world map, career signpost, quests, arcade, scrolls, trophies.
  house: CastleTurret,
  path: MapTrifold,
  flag: Signpost,
  pencil: Sword,
  code: GameController,
  book: Scroll,
  certificate: Trophy,
  gear: GearSix,
  user: UserCircle,
};

export function NavIcon({ name, size = 18 }: { name: NavIconName; size?: number }) {
  if (name === "hero") return <HeroIcon size={size} />;
  const Icon = ICONS[name];
  return <Icon weight="fill" size={size} aria-hidden="true" />;
}

/** The Character menu shows the learner's own pixel character, so it changes as they dress it up. */
function HeroIcon({ size }: { size: number }) {
  const avatar = useProgress((s) => s.avatar);
  return <Sprite avatar={avatar} className="w-auto" style={{ height: size + 6 }} />;
}
