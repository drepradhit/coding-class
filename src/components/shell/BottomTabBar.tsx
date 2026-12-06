"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { isActive, TAB_NAV } from "./nav";
import { NavIcon } from "./NavIcon";

/** Phone navigation: pinned to the bottom edge, full width (not a floating pill). */
export function BottomTabBar() {
  const m = useMessages();
  const pathname = usePathname();
  return (
    <nav aria-label={m.nav.main} className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-ink bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {TAB_NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative isolate flex h-16 flex-col items-center justify-center gap-1 font-pixel text-small transition-colors",
                  active ? "font-bold text-ink" : "text-secondary",
                )}
              >
                {active && <span aria-hidden="true" className="absolute inset-x-3 top-1.5 bottom-1.5 -z-10 bg-teal-50 pixel" />}
                <NavIcon name={item.icon} size={22} />
                {m.nav[item.label]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
