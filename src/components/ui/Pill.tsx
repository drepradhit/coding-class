import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  white: "bg-surface text-primary",
  ink: "bg-ink text-on-dark",
  pink: "bg-accent-pink text-ink",
  muted: "bg-surface-muted text-secondary",
};

type PillProps = {
  tone?: keyof typeof tones;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function Pill({ tone = "white", icon, className, children }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-pill px-3 text-tiny whitespace-nowrap [&_svg]:size-3.5",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
