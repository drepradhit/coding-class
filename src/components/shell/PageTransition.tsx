import type { ReactNode } from "react";

/** Page entrance (DESIGN.md §6). CSS, not motion: it starts at first paint instead of after hydration. */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="animate-enter">{children}</div>;
}
