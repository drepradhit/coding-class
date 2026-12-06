"use client";

import { MagnifyingGlass } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { openSearch } from "./search";

export function SearchButton({ variant = "pill", className }: { variant?: "pill" | "icon"; className?: string }) {
  if (variant === "icon")
    return (
      <button
        type="button"
        onClick={openSearch}
        aria-label="Cari (Ctrl+K)"
        className={cn("grid size-10 cursor-pointer place-items-center rounded-control border border-border bg-surface hover:bg-surface-muted", className)}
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
        "flex h-11 w-full cursor-pointer items-center gap-3 rounded-card bg-surface-muted px-4 text-body text-secondary hover:bg-surface-sunken rail:justify-center rail:px-0",
        className,
      )}
    >
      <MagnifyingGlass weight="bold" size={18} aria-hidden="true" />
      <span className="flex-1 text-left rail:sr-only">Cari</span>
      <kbd className="rounded-md bg-surface px-1.5 text-tiny rail:hidden">⌘K</kbd>
    </button>
  );
}
