"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LOCALE_COOKIE, LOCALES } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";
import { useLocale, useMessages } from "./I18nProvider";

/** ID / EN switch. Saves the choice in a cookie for a year and re-renders the page on the server. */
export function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale();
  const m = useMessages();
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <div role="group" aria-label={m.lang.label} className={cn("pixel flex h-9 bg-surface font-pixel text-body-lg", pending && "opacity-60", className)}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={l === locale}
          onClick={() => {
            document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
            start(() => router.refresh());
          }}
          className={cn("cursor-pointer px-2.5 uppercase", l === locale ? "bg-ink text-on-dark" : "text-ink hover:bg-surface-muted")}
        >
          <span aria-hidden="true">{l}</span>
          <span className="sr-only">{m.lang.name[l]}</span>
        </button>
      ))}
    </div>
  );
}
