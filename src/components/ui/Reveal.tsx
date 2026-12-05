import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Staggered entrance: fade + y 16→0, 50ms per index, capped so the total stays under 400ms. CSS-only for fast LCP. */
export function Reveal({ index = 0, className, children }: { index?: number; className?: string; children: ReactNode }) {
  return (
    <div
      className={cn("animate-enter", className)}
      style={{ animationDelay: `${Math.min(index, 7) * 50}ms`, "--enter-y": "16px" } as CSSProperties}
    >
      {children}
    </div>
  );
}
