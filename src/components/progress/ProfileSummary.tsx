"use client";

import { Avatar } from "@/components/ui/Avatar";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp } from "@/lib/progress/xp";
import { cn } from "@/lib/utils";

export const DEFAULT_NAME = "Pelajar";

export function useDisplayName() {
  return useProgress((s) => s.displayName) || DEFAULT_NAME;
}

export function MyAvatar({ size, className }: { size: number; className?: string }) {
  return <Avatar name={useDisplayName()} size={size} className={className} />;
}

/** Name + level next to the avatar in the top bar. */
export function ProfileLine({ className }: { className?: string }) {
  const name = useDisplayName();
  const xp = useProgress((s) => s.xp);
  return (
    <span className={cn("flex flex-col leading-tight", className)}>
      <span className="text-small font-semibold text-primary">{name}</span>
      <span className="text-tiny text-muted tabular-nums">
        Level {levelFromXp(xp)} · {xp.toLocaleString("id-ID")} XP
      </span>
    </span>
  );
}
