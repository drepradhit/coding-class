"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip } from "radix-ui";
import { useMessages } from "@/components/i18n/I18nProvider";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";
import { isActive, isRailRoute, SIDEBAR_NAV } from "./nav";
import { NavIcon } from "./NavIcon";

// Each menu item keeps its own color, like items in an inventory.
const ICON_COLOR: Record<string, string> = {
  house: "text-teal-700",
  path: "text-sky-700",
  flag: "text-coral-700",
  pencil: "text-sun-700",
  code: "text-coral-700",
  book: "text-sky-700",
  certificate: "text-sun-700",
  gear: "text-muted",
  hero: "text-teal-700",
};

export function NavLinks({ exerciseIds }: { exerciseIds: string[] }) {
  const m = useMessages();
  const pathname = usePathname();
  const rail = isRailRoute(pathname);
  const done = useProgress((s) => s.exercises);
  const pending = exerciseIds.filter((id) => done[id]?.status !== "passed").length;
  return (
    <Tooltip.Provider delayDuration={200}>
      <ul className="flex flex-col gap-1.5">
        {SIDEBAR_NAV.map((item) => {
          const active = isActive(pathname, item.href);
          const count = item.badgeKey === "exercises" ? pending : 0;
          return (
            <li key={item.href}>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex h-11 items-center gap-3 pr-3 pl-7 font-pixel text-body-lg font-semibold transition-colors duration-100 rail:justify-center rail:px-0",
                      active ? "text-ink" : "text-secondary hover:text-ink",
                    )}
                  >
                    {active && (
                      // The active card slides between items so you can see where you moved.
                      <motion.span
                        layoutId="nav-active"
                        className="pixel absolute inset-0 bg-surface"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}
                    {/* RPG menu cursor: steady on the active item, appears on hover elsewhere. */}
                    <span
                      aria-hidden="true"
                      className={cn("absolute left-2 text-small text-ink rail:hidden", active ? "animate-blink" : "opacity-0 group-hover:opacity-100")}
                    >
                      ▶
                    </span>
                    <span className={cn("relative", ICON_COLOR[item.icon])}>
                      <NavIcon name={item.icon} size={22} />
                    </span>
                    <span className="relative rail:sr-only">{m.nav[item.label]}</span>
                    {count > 0 && (
                      <span className="relative ml-auto pixel bg-coral-500 px-1.5 text-tiny tabular-nums text-ink rail:absolute rail:top-0.5 rail:right-1 rail:ml-0">
                        {count > 99 ? "99+" : count}
                        <span className="sr-only"> {m.nav.pendingExercises}</span>
                      </span>
                    )}
                  </Link>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content side="right" sideOffset={10} className={cn("z-50 bg-navy px-3 py-1.5 font-pixel text-small text-on-dark shadow-menu", !rail && "lg:hidden")}>
                    {m.nav[item.label]}
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </li>
          );
        })}
      </ul>
    </Tooltip.Provider>
  );
}
