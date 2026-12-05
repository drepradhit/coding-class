"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/Skeleton";

const PlaygroundApp = dynamic(() => import("./PlaygroundApp"), {
  ssr: false,
  loading: () => <Skeleton className="h-[calc(100dvh-13rem)] min-h-[520px] w-full rounded-card" />,
});

export function PlaygroundLoader() {
  return <PlaygroundApp />;
}
