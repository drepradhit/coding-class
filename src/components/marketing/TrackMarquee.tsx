"use client";

import { Pause, Play } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { ShapeTile } from "@/components/ui/ShapeTile";
import { TechIcon } from "@/components/shell/TechIcon";
import { TRACKS } from "@/lib/tracks";
import { cn } from "@/lib/utils";

const SHAPES = ["scallop", "circle", "squircle"] as const;

export function TrackMarquee() {
  const [paused, setPaused] = useState(false);
  const items = Object.entries(TRACKS);
  const row = (hidden: boolean) =>
    items.map(([slug, t], i) => (
      <li key={`${slug}-${hidden}`} aria-hidden={hidden || undefined}>
        <Link href={`/belajar/${slug}`} tabIndex={hidden ? -1 : undefined} className="block rounded-pill transition-transform duration-200 hover:-translate-y-1">
          <ShapeTile shape={SHAPES[i % 3]!} tone={t.pastel} label={t.title.split(" ")[0]!} icon={<TechIcon icon={t.icon} color={t.accent} />} size={112} />
        </Link>
      </li>
    ));
  return (
    <div className="relative">
      <div className="group relative overflow-hidden py-2">
        {/* Static edge fades instead of mask-image: a mask over a moving layer forces a repaint every frame. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-surface to-transparent" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-surface to-transparent" />
        <ul
          className={cn(
            "flex w-max gap-6 will-change-transform motion-safe:animate-[marquee_40s_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
            paused && "[animation-play-state:paused]!",
          )}
        >
          {row(false)}
          {row(true)}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Jalankan animasi daftar jalur" : "Hentikan animasi daftar jalur"}
        className="absolute -bottom-12 right-0 grid size-10 cursor-pointer place-items-center rounded-pill border border-border bg-surface motion-reduce:hidden"
      >
        {paused ? <Play weight="fill" size={14} aria-hidden="true" /> : <Pause weight="fill" size={14} aria-hidden="true" />}
      </button>
    </div>
  );
}
