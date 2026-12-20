"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { isActive, TAB_NAV } from "./nav";
import { NavIcon } from "./NavIcon";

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
                aria-label={item.icon === "user" ? m.nav.profileLink : undefined}
                className={cn(
                  "relative isolate flex h-15 flex-col items-center justify-center gap-1 font-pixel text-small leading-none transition-colors active:bg-surface-muted max-[360px]:text-tiny",
                  active ? "font-bold text-ink" : "text-secondary",
                )}
              >
                {active && <span aria-hidden="true" className="pixel absolute inset-x-1 inset-y-2 -z-10 bg-teal-50 min-[360px]:inset-x-1.5" />}
                <NavIcon name={item.icon} size={22} />
                {item.icon === "code" ? m.nav.code : m.nav[item.label]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
