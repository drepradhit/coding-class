"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip } from "radix-ui";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";
import { isActive, isRailRoute, SIDEBAR_NAV } from "./nav";
import { NavIcon } from "./NavIcon";

// Explorer file-type colors, like an editor's icon theme.
const ICON_COLOR: Record<string, string> = {
  house: "text-teal-700",
  path: "text-sky-700",
  pencil: "text-sun-700",
  code: "text-coral-700",
  book: "text-sky-700",
  certificate: "text-sun-700",
  gear: "text-muted",
};

export function NavLinks({ exerciseIds }: { exerciseIds: string[] }) {
  const pathname = usePathname();
  const rail = isRailRoute(pathname);
  const done = useProgress((s) => s.exercises);
  const pending = exerciseIds.filter((id) => done[id]?.status !== "passed").length;
  return (
    <Tooltip.Provider delayDuration={200}>
      <ul className="flex flex-col gap-1">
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
                      "relative flex h-9 items-center gap-2.5 rounded-control px-3 font-mono text-small transition-colors duration-150 rail:h-11 rail:justify-center rail:px-0",
                      active ? "text-primary" : "text-secondary hover:bg-surface-muted hover:text-primary",
                    )}
                  >
                    {active && (
                      // The active card slides between items so you can see where you moved.
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-control border-l-2 border-teal-500 bg-surface-sunken"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}
                    <span className={cn("relative", ICON_COLOR[item.icon])}>
                      <NavIcon name={item.icon} size={18} />
                    </span>
                    <span className="relative rail:sr-only">
                      {item.file ?? item.label}
                      <span aria-hidden="true" className="text-muted">{item.ext}</span>
                    </span>
                    {count > 0 && (
                      <span className="relative ml-auto rounded-control bg-coral-50 px-1.5 py-0.5 text-tiny tabular-nums text-coral-800 rail:absolute rail:-top-1 rail:-right-1 rail:ml-0">
                        {count > 99 ? "99+" : count}
                        <span className="sr-only"> latihan belum lulus</span>
                      </span>
                    )}
                  </Link>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content side="right" sideOffset={10} className={cn("z-50 rounded-control bg-navy px-3 py-1.5 font-mono text-tiny text-on-dark shadow-menu", !rail && "lg:hidden")}>
                    {item.label}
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
