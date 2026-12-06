"use client";

import { MagnifyingGlass } from "@phosphor-icons/react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { openSearch } from "./search";

export function SearchButton({ variant = "pill", className }: { variant?: "pill" | "icon"; className?: string }) {
  const m = useMessages();
  if (variant === "icon")
    return (
      <button
        type="button"
        onClick={openSearch}
        aria-label={m.search.open}
        className={cn("pixel-btn grid size-10 cursor-pointer place-items-center bg-surface text-ink hover:bg-surface-muted", className)}
      >
        <MagnifyingGlass weight="bold" size={18} aria-hidden="true" />
      </button>
    );
  return (
    <button
      type="button"
      onClick={openSearch}
      aria-keyshortcuts="Control+K Meta+K"
      className={cn(
        "pixel flex h-9 w-full cursor-pointer items-center gap-2.5 bg-surface-muted px-3 text-small text-secondary transition-colors hover:bg-surface-sunken hover:text-ink",
        className,
      )}
    >
      <MagnifyingGlass weight="bold" size={18} aria-hidden="true" />
      <span className="flex-1 text-left">{m.search.placeholder}</span>
      <kbd className="border-2 border-ink bg-surface px-1 font-pixel text-tiny text-ink">⌘K</kbd>
    </button>
  );
}
