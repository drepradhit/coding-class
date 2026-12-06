import { CastleTurret, FlagBanner, GameController, GearSix, MapTrifold, Scroll, Sword, Trophy, UserCircle } from "@phosphor-icons/react";
import type { NavIconName } from "./nav";

const ICONS = {
  // Game-world stand-ins: home base, world map, quests, arcade, scrolls, trophies.
  house: CastleTurret,
  path: MapTrifold,
  flag: FlagBanner,
  pencil: Sword,
  code: GameController,
  book: Scroll,
  certificate: Trophy,
  gear: GearSix,
  user: UserCircle,
};

export function NavIcon({ name, size = 18 }: { name: NavIconName; size?: number }) {
  const Icon = ICONS[name];
  return <Icon weight="fill" size={size} aria-hidden="true" />;
}
