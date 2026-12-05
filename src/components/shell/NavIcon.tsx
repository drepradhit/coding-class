import {
  BookOpenText,
  Certificate,
  Code,
  GearSix,
  House,
  PencilSimpleLine,
  Path,
  UserCircle,
} from "@phosphor-icons/react";
import type { NavIconName } from "./nav";

const ICONS = {
  house: House,
  path: Path,
  pencil: PencilSimpleLine,
  code: Code,
  book: BookOpenText,
  certificate: Certificate,
  gear: GearSix,
  user: UserCircle,
};

export function NavIcon({ name, size = 18 }: { name: NavIconName; size?: number }) {
  const Icon = ICONS[name];
  return <Icon weight="fill" size={size} aria-hidden="true" />;
}
