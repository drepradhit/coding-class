"use client";

import { GitFork } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { TechIcon } from "@/components/shell/TechIcon";
import { trackMeta } from "@/lib/tracks";

/** A career as a mini road of course icons; hovering wakes your character up and it starts walking. */
export function RoadmapCard({ index, slug, title, tagline, tone, tracks, forks }: { index: number; slug: string; title: string; tagline: string; tone: string; tracks: string[]; forks: number }) {
  const m = useMessages().roadmap;
  const locale = useLocale();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const shown = tracks.slice(0, 6);
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24, rotate: index % 2 ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 22, delay: (index % 2) * 0.08 }}
      className="grid"
    >
      <Link
        href={`/roadmap/${slug}`}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        className="pixel-btn group relative flex flex-col gap-4 overflow-hidden p-5 transition-transform hover:-translate-y-1"
        style={{ backgroundColor: `var(--${tone}-50)` }}
      >
        <div className="flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 className="font-pixel text-h3">{title}</h2>
            <p className="text-small text-secondary">{tagline}</p>
          </div>
          {forks > 0 && (
            <span className="pixel flex shrink-0 items-center gap-1 bg-surface px-2 py-0.5 font-pixel text-small">
              <GitFork weight="bold" aria-hidden="true" /> {forks}
            </span>
          )}
        </div>
        {/* The road: icons on a wavy dashed path, your character at the start. */}
        <div aria-hidden="true" className="relative flex h-24 items-center gap-0 pl-12">
          <motion.span className="absolute bottom-3 left-0" animate={hover && !reduce ? { x: [0, 18, 0] } : { x: 0 }} transition={{ duration: 1.2, repeat: hover ? Infinity : 0 }}>
            <Buddy action={hover ? "walk" : "idle"} className="h-12" />
          </motion.span>
          {shown.map((t, i) => {
            const meta = trackMeta(t, locale);
            return (
              <span key={t} className="flex items-center" style={{ transform: `translateY(${i % 2 ? 12 : -12}px)` }}>
                {i > 0 && <span className="w-3 border-t-[3px] border-dashed border-ink sm:w-5" />}
                <motion.span
                  className="pixel grid size-10 place-items-center bg-surface"
                  animate={hover && !reduce ? { y: [0, -6, 0] } : { y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08, repeat: hover ? Infinity : 0, repeatDelay: 0.6 }}
                >
                  {meta.icon ? <TechIcon icon={meta.icon} size={20} color={meta.accent} /> : <span className="font-pixel text-small">&gt;_</span>}
                </motion.span>
              </span>
            );
          })}
          {tracks.length > shown.length && <span className="ml-2 font-pixel text-body-lg">+{tracks.length - shown.length}</span>}
        </div>
        <span className="flex items-center justify-between font-pixel text-body-lg">
          <span className="text-secondary">{m.stops(tracks.length)}</span>
          <span className="flex items-center gap-1">
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              ▶
            </span>{" "}
            {m.open}
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
