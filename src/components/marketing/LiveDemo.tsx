"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const LiveDemoApp = dynamic(() => import("./LiveDemoApp"), { ssr: false, loading: Placeholder });

// Same footprint as the loaded editor, so nothing shifts when it arrives.
function Placeholder() {
  return <div aria-hidden="true" className="h-[480px] rounded-panel border border-border bg-surface md:h-[444px]" />;
}

/** CodeMirror (~570KB) is only fetched once the demo is about to scroll into view, not on the landing's first load. */
export function LiveDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setNear(true), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{near ? <LiveDemoApp /> : <Placeholder />}</div>;
}
