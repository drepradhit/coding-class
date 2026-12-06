"use client";

import { Avatar } from "@/components/ui/Avatar";
import { useProgress } from "@/lib/progress/store";

export const DEFAULT_NAME = "Pelajar";

export function useDisplayName() {
  return useProgress((s) => s.displayName) || DEFAULT_NAME;
}

export function MyAvatar({ size, className }: { size: number; className?: string }) {
  return <Avatar name={useDisplayName()} size={size} className={className} />;
}
