import type { ReactNode } from "react";
import type { Pastel } from "@/lib/tokens";
import { cn } from "@/lib/utils";

type CardProps = {
  tone?: Pastel | "surface";
  hover?: boolean;
  as?: "div" | "article" | "section";
  className?: string;
  children: ReactNode;
};

export function Card({ tone = "surface", hover, as: Tag = "div", className, children }: CardProps) {
  return (
    <Tag
      style={{ backgroundColor: `var(--${tone})` }}
      className={cn(
        "relative rounded-card p-6",
        // Shadow lives on a pseudo-element so only opacity/transform animate.
        hover &&
          "transition-transform duration-200 ease-(--ease-out-soft) after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:opacity-0 after:shadow-card-hover after:transition-opacity after:duration-200 hover:-translate-y-1 hover:after:opacity-100",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
