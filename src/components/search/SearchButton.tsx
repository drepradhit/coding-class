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
        className={cn("grid size-10 cursor-pointer place-items-center rounded-control border border-border bg-page text-secondary hover:bg-surface-muted", className)}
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
        "flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-control border border-border bg-page px-3 font-mono text-small text-muted transition-colors hover:border-border-strong hover:text-secondary",
        className,
      )}
    >
      <MagnifyingGlass weight="bold" size={18} aria-hidden="true" />
      <span className="flex-1 text-left">Cari materi…</span>
      <kbd className="rounded-[4px] border border-border px-1.5 text-tiny">⌘K</kbd>
    </button>
  );
}
