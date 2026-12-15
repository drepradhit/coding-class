"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useHydrated } from "@/lib/progress/store";

/** A shared offline clock. Pausing, leaving the viewport or changing tabs never skips content. */
export function usePlayback(end: number) {
  const [frame, setFrame] = useState(0);
  const [mode, setMode] = useState<"auto" | "play" | "pause">("auto");
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const stage = useRef<HTMLDivElement>(null);
  const still = mode === "auto" && hydrated && !!reduce;
  const running = mode !== "pause" && !still && frame < end;
  useEffect(() => {
    const node = stage.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.55);
      },
      { threshold: [0, 0.55] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || !running) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setFrame((v) => Math.min(end, v + 1));
    }, 100);
    return () => window.clearInterval(timer);
  }, [visible, running, end]);
  function seek(value: number, play?: boolean) {
    setFrame(Math.max(0, Math.min(value, end)));
    if (play !== undefined) setMode(play ? "play" : "pause");
  }
  return {
    frame,
    stage,
    running,
    still,
    seek,
    toggle: () => setMode(running ? "pause" : "play"),
  };
}
