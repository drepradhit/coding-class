"use client";

import dynamic from "next/dynamic";
import { STARTER } from "./starter";

const HEIGHT = "h-[calc(100dvh-13rem)] min-h-[520px] md:h-[calc(100dvh-12rem)]";

// Rendered during SSR and until the app chunk loads: same layout, starter code as plain text.
function Placeholder() {
  return (
    <div className={`flex flex-col gap-3 ${HEIGHT}`} aria-busy="true">
      <div className="h-8" />
      <div className="grid min-h-0 flex-1 gap-3 md:grid-cols-2">
        <pre className="overflow-hidden rounded-card border border-border bg-code-bg px-5 pt-14 font-mono text-[14px] leading-[1.65] whitespace-pre-wrap text-on-dark/80">
          {STARTER.html}
        </pre>
        <div className="hidden rounded-card border border-border md:block" />
      </div>
    </div>
  );
}

// Start fetching the editor alongside the app chunk instead of after it (avoids a load waterfall).
if (typeof window !== "undefined") void import("@/components/code/Editor");

const PlaygroundApp = dynamic(() => import("./PlaygroundApp"), { ssr: false, loading: Placeholder });

export function PlaygroundLoader() {
  return <PlaygroundApp />;
}
