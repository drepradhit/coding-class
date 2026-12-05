"use client";

import { Avatar } from "@/components/ui/Avatar";
import { XPBar } from "@/components/ui/XPBar";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp, levelProgress } from "@/lib/progress/xp";

export const DEFAULT_NAME = "Pelajar";

export function useDisplayName() {
  return useProgress((s) => s.displayName) || DEFAULT_NAME;
}

export function MyAvatar({
  size,
  className,
}: {
  size: number;
  className?: string;
}) {
  return <Avatar name={useDisplayName()} size={size} className={className} />;
}

export function ProfileSummary() {
  const name = useDisplayName();
  const xp = useProgress((s) => s.xp);
  const level = levelFromXp(xp);
  return (
    <div className="flex w-full flex-col gap-1.5 rail:hidden">
      <p className="text-title">{name}</p>
      <p className="text-small text-muted">
        Level {level} · {xp.toLocaleString("id-ID")} XP
      </p>
      <XPBar
        value={levelProgress(xp) * 100}
        max={100}
        label={`Progres menuju level ${level + 1}`}
        className="mx-auto mt-1 w-40"
      />
    </div>
  );
}
