"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip } from "radix-ui";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { isActive, SIDEBAR_NAV } from "./nav";
import { NavIcon } from "./NavIcon";

type NavLinksProps = { badges?: { exercises?: number } };

export function NavLinks({ badges = {} }: NavLinksProps) {
  const pathname = usePathname();
  return (
    <Tooltip.Provider delayDuration={200}>
      <ul className="flex flex-col gap-1">
        {SIDEBAR_NAV.map((item) => {
          const active = isActive(pathname, item.href);
          const count = item.badgeKey ? badges[item.badgeKey] : undefined;
          return (
            <li key={item.href}>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex h-11 items-center gap-3 rounded-pill px-4 text-body font-medium transition-colors max-lg:justify-center max-lg:px-0",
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
                      <span className="max-lg:sr-only">{item.label}</span>
                    </span>
                    {!!count && (
                      <Badge
                        count={count}
                        inverted={active}
                        className="relative ml-auto max-lg:absolute max-lg:-top-1 max-lg:-right-1 max-lg:scale-90"
                      />
                    )}
                  </Link>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content
                    side="right"
                    sideOffset={10}
                    className="z-50 rounded-pill bg-ink px-3 py-1.5 text-tiny text-on-dark lg:hidden"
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
