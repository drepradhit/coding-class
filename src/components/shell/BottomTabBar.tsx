"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { isActive, TAB_NAV } from "./nav";
import { NavIcon } from "./NavIcon";

/** Phone navigation: pinned to the bottom edge, full width (not a floating pill). */
export function BottomTabBar() {
  const pathname = usePathname();
  return (
    <nav aria-label="Navigasi utama" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {TAB_NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-16 flex-col items-center justify-center gap-1 text-tiny transition-colors",
                  active ? "font-semibold text-teal-700" : "text-muted",
                )}
              >
                {active && <span aria-hidden="true" className="absolute top-0 h-[3px] w-8 rounded-b-pill bg-teal-700" />}
                <NavIcon name={item.icon} size={22} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
