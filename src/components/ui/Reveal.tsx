import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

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
