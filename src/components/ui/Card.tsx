import type { ReactNode } from "react";
import type { Tone } from "@/lib/tokens";
import { cn } from "@/lib/utils";

type CardProps = {
  tone?: Tone | "surface";
  hover?: boolean;
  as?: "div" | "article" | "section" | "li";
  className?: string;
  children: ReactNode;
};

/** Resting cards are flat with a hairline; the shadow appears only on hover (DESIGN.md v2 §3). */
export function Card({ tone = "surface", hover, as: Tag = "div", className, children }: CardProps) {
  return (
    <Tag
      style={tone === "surface" ? undefined : { backgroundColor: `var(--${tone}-50)` }}
      className={cn(
        "relative rounded-card p-5",
        tone === "surface" && "border border-border bg-surface",
        hover && "transition-[box-shadow,border-color] duration-150 hover:border-transparent hover:shadow-sm",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
