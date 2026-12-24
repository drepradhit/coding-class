"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const LiveDemoApp = dynamic(() => import("./LiveDemoApp"), { ssr: false, loading: Placeholder });

function Placeholder() {
  return <div aria-hidden="true" className="pixel h-[790px] bg-surface md:h-[625px]" />;
}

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
