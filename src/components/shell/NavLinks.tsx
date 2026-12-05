"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip } from "radix-ui";
import { Badge } from "@/components/ui/Badge";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";
import { isActive, isRailRoute, SIDEBAR_NAV } from "./nav";
import { NavIcon } from "./NavIcon";

type NavLinksProps = { exerciseIds: string[] };

export function NavLinks({ exerciseIds }: NavLinksProps) {
  const pathname = usePathname();
  const done = useProgress((s) => s.exercises);
  const pending = exerciseIds.filter((id) => done[id]?.status !== "passed").length;
  const rail = isRailRoute(pathname);
  return (
    <Tooltip.Provider delayDuration={200}>
      <ul className="flex flex-col gap-1">
        {SIDEBAR_NAV.map((item) => {
          const active = isActive(pathname, item.href);
          const count = item.badgeKey === "exercises" ? pending : undefined;
          return (
            <li key={item.href}>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex h-11 items-center gap-3 rounded-pill px-4 text-body font-medium transition-colors rail:justify-center rail:px-0",
                      active ? "font-semibold text-on-dark" : "text-primary hover:bg-surface-muted",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-pill bg-ink"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative flex items-center gap-3">
                      <NavIcon name={item.icon} />
                      <span className="rail:sr-only">{item.label}</span>
                    </span>
                    {!!count && (
                      <Badge
                        count={count}
                        inverted={active}
                        className="relative ml-auto rail:absolute rail:-top-1 rail:-right-1 rail:scale-90"
                      />
                    )}
                  </Link>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content
                    side="right"
                    sideOffset={10}
                    className={cn("z-50 rounded-pill bg-ink px-3 py-1.5 text-tiny text-on-dark", !rail && "lg:hidden")}
                  >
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
