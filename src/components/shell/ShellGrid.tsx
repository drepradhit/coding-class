"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { isRailRoute } from "./nav";

export function ShellGrid({ children }: { children: ReactNode }) {
  const rail = isRailRoute(usePathname());
  return (
    <div data-shell="" data-rail={rail || undefined} className={cn("min-h-dvh md:grid md:grid-cols-[80px_minmax(0,1fr)]", !rail && "lg:grid-cols-[256px_minmax(0,1fr)]")}>
      {children}
    </div>
  );
}
