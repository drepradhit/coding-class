"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { useMessages } from "@/components/i18n/I18nProvider";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { cn } from "@/lib/utils";
import { isActive, SIDEBAR_NAV } from "./nav";
import { NavIcon } from "./NavIcon";

export function MobileMenu({ className }: { className: string }) {
  const m = useMessages();
  const pathname = usePathname();
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={cn(
          "flex size-11 shrink-0 cursor-pointer flex-col items-center justify-center font-pixel text-tiny leading-none active:bg-surface-muted",
          className,
        )}
      >
        <List weight="bold" size={22} aria-hidden="true" />
        Menu
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 w-[min(90vw,22rem)] overflow-y-auto overscroll-contain border-l-[3px] border-ink bg-surface px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))]"
        >
          <div className="flex items-center justify-between border-b-2 border-ink pb-2">
            <Dialog.Title className="text-h2">Menu</Dialog.Title>
            <Dialog.Close
              aria-label={m.nav.close}
              className="grid size-11 cursor-pointer place-items-center active:bg-surface-muted"
            >
              <X weight="bold" size={22} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav aria-label={m.nav.main} className="grid gap-1 py-3">
            {SIDEBAR_NAV.map(({ href, icon, label }) => (
              <Dialog.Close asChild key={href}>
                <Link
                  href={href}
                  aria-current={isActive(pathname, href) ? "page" : undefined}
                  className="flex min-h-11 items-center gap-3 px-3 font-pixel text-body-lg hover:bg-surface-muted active:bg-sun-50 aria-[current=page]:bg-teal-50 aria-[current=page]:pixel"
                >
                  <NavIcon name={icon} size={21} />
                  {href === "/dashboard" ? m.site.dashboard : m.nav[label]}
                </Link>
              </Dialog.Close>
            ))}
          </nav>
          <div className="flex items-center justify-between border-t-2 border-border pt-4 font-pixel text-body-lg">
            {m.lang.label}
            <LanguageToggle className="h-11 [&>button]:min-w-11" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
