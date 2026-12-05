import type { ReactNode } from "react";

// M3: renders the wrapped code block as-is. M4 replaces this with the runnable editor.
export function TryIt({ children }: { children?: ReactNode; files?: Record<string, string>; runner?: string; height?: number }) {
  return <>{children}</>;
}
