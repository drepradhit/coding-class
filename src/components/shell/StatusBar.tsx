"use client";

import { Fire, GitBranch, Lightning } from "@phosphor-icons/react";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp } from "@/lib/progress/xp";

/** Editor-style status bar with the learner's real numbers. Desktop only; phones have the tab bar. */
export function StatusBar() {
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak.current);
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 hidden h-7 items-center gap-5 bg-teal-700 px-4 font-mono text-tiny text-on-accent md:flex">
      <span className="flex items-center gap-1.5">
        <GitBranch weight="bold" size={13} aria-hidden="true" />
        level-{levelFromXp(xp)}
      </span>
      <span className="flex items-center gap-1.5 tabular-nums">
        <Lightning weight="fill" size={13} aria-hidden="true" />
        {xp.toLocaleString("id-ID")} XP
      </span>
      <span className="flex items-center gap-1.5 tabular-nums">
        <Fire weight="fill" size={13} aria-hidden="true" />
        streak {streak} hari
      </span>
      <span className="ml-auto hidden lg:inline">Bahasa Indonesia</span>
      <span className="hidden lg:inline">UTF-8</span>
      <span>
        <kbd className="font-mono">⌘K</kbd> cari
      </span>
    </footer>
  );
}
