import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  white: "bg-surface text-primary border border-border",
  teal: "bg-teal-50 text-teal-800",
  coral: "bg-coral-50 text-coral-800",
  sun: "bg-sun-50 text-sun-700",
  sky: "bg-sky-50 text-sky-800",
  muted: "bg-surface-muted text-secondary",
};

/** Small tag: the only place, with badges and avatars, where the pill shape is used. */
export function Pill({ tone = "muted", icon, className, children }: { tone?: keyof typeof tones; icon?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex h-6 items-center gap-1 rounded-pill px-2.5 text-tiny whitespace-nowrap [&_svg]:size-3.5", tones[tone], className)}>
      {icon}
      {children}
    </span>
  );
}
