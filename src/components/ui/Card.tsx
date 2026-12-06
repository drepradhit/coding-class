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

/** Flat card with a hairline; hover brightens the surface (DESIGN.md v3). */
export function Card({ tone = "surface", hover, as: Tag = "div", className, children }: CardProps) {
  return (
    <Tag
      // A tone shows as a top line in its ink, like an editor's active tab, not as a filled card.
      style={tone === "surface" ? undefined : { boxShadow: `inset 0 2px 0 var(--${tone}-700)` }}
      className={cn(
        "relative rounded-card border border-border bg-surface p-5",
        hover && "transition-[background-color,border-color] duration-150 hover:border-border-strong hover:bg-surface-muted",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
