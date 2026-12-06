"use client";

import { useMessages } from "@/components/i18n/I18nProvider";
import { Avatar } from "@/components/ui/Avatar";
import { useProgress } from "@/lib/progress/store";

export function useDisplayName() {
  const fallback = useMessages().home.defaultName;
  return useProgress((s) => s.displayName) || fallback;
}

export function MyAvatar({ size, className }: { size: number; className?: string }) {
  return <Avatar name={useDisplayName()} size={size} className={className} />;
}
