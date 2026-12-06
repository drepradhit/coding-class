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

/** Pixel-outlined card; a tone fills it with its -50 tint. Hover lifts it a step (DESIGN.md v4). */
export function Card({ tone = "surface", hover, as: Tag = "div", className, children }: CardProps) {
  return (
    <Tag
      style={tone === "surface" ? undefined : { backgroundColor: `var(--${tone}-50)` }}
      className={cn(
        "pixel relative bg-surface p-5",
        hover && "transition-transform duration-150 hover:-translate-y-1",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
