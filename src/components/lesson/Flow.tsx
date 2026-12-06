import {
  Bug,
  CheckCircle,
  Code,
  Cpu,
  Database,
  Desktop,
  DeviceMobile,
  Globe,
  House,
  Lightbulb,
  ListNumbers,
  MagnifyingGlass,
  Money,
  PersonSimpleWalk,
  PuzzlePiece,
  ShoppingBag,
  Storefront,
  Terminal,
  User,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

export const FLOW_ICONS = {
  bug: Bug,
  check: CheckCircle,
  code: Code,
  cpu: Cpu,
  database: Database,
  desktop: Desktop,
  hp: DeviceMobile,
  globe: Globe,
  home: House,
  idea: Lightbulb,
  list: ListNumbers,
  search: MagnifyingGlass,
  money: Money,
  walk: PersonSimpleWalk,
  puzzle: PuzzlePiece,
  bag: ShoppingBag,
  shop: Storefront,
  terminal: Terminal,
  user: User,
  fix: Wrench,
};

/** A process drawn as numbered cards with arrows: left to right on wide screens, top to bottom on phones. */
export function Flow({ children }: { children: ReactNode }) {
  return <ol className="my-8 flex list-none flex-col gap-3 p-0 md:flex-row md:items-stretch [counter-reset:flow]">{children}</ol>;
}

export function FlowStep({ icon, title, children }: { icon?: keyof typeof FLOW_ICONS; title: string; children?: ReactNode }) {
  const Icon = icon ? FLOW_ICONS[icon] : null;
  return (
    <li className="group flex flex-1 flex-col items-center gap-1.5 md:flex-row md:gap-3 [counter-increment:flow]">
      <span aria-hidden="true" className="font-pixel text-body text-teal-700 group-first:hidden md:-mr-1 md:text-h3">
        <span className="md:hidden">▼</span>
        <span className="hidden md:inline">▶</span>
      </span>
      {/* Phones: compact row (icon left). Wide screens: tall card (icon on top). */}
      <div className="pixel flex h-full w-full items-center gap-3 bg-surface px-3 py-2.5 md:flex-col md:gap-2 md:py-4 md:text-center">
        <span className="pixel grid size-10 shrink-0 place-items-center bg-sun-400 text-ink md:size-11">
          {Icon ? <Icon weight="fill" size={22} aria-hidden="true" /> : <span className="font-pixel text-h3 before:content-[counter(flow)]" />}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5 md:items-center md:gap-2">
          <p className="m-0 font-pixel text-body-lg leading-tight">{title}</p>
          {children && <div className="text-small text-secondary [&>p]:m-0">{children}</div>}
        </div>
      </div>
    </li>
  );
}
