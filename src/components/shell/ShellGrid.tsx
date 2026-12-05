"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { isRailRoute } from "./nav";

export function ShellGrid({ children }: { children: ReactNode }) {
  const rail = isRailRoute(usePathname());
  return (
    <div
      data-rail={rail || undefined}
      className={cn(
        "grid gap-8 p-5 pb-32 md:grid-cols-[72px_minmax(0,1fr)] md:pb-5 lg:p-8",
        !rail && "lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)]",
      )}
    >
      {children}
    </div>
  );
}
