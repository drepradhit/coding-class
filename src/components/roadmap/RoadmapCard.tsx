"use client";

import { GitFork } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { TechIcon } from "@/components/shell/TechIcon";
import { trackMeta } from "@/lib/tracks";
import { lookOf, RoadmapScene } from "./RoadmapScene";

/** A career as a mini road of course icons beside a little scene of the job. Each career has its own pose, idle loop and pattern; hovering makes your character walk. */
export function RoadmapCard({
  index,
  slug,
  title,
  tagline,
  tone,
  tracks,
  forks,
}: {
  index: number;
  slug: string;
  title: string;
  tagline: string;
  tone: string;
  tracks: string[];
  forks: number;
}) {
  const m = useMessages().roadmap;
  const locale = useLocale();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const shown = tracks.slice(0, 4);
  const look = lookOf(slug);
  return (
    <motion.div
      initial={
        reduce ? false : { opacity: 0, y: 24, rotate: index % 2 ? 1.5 : -1.5 }
      }
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 22,
        delay: (index % 2) * 0.08,
      }}
      className="grid"
    >
      <Link
        href={`/roadmap/${slug}`}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        className="group relative flex pixel-btn flex-col gap-4 overflow-hidden p-5 transition-transform hover:-translate-y-1"
        style={{ backgroundColor: `var(--${tone}-50)` }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: look.pattern }}
        />
        <div className="relative flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="w-fit bg-ink px-1.5 font-pixel text-small text-on-dark">
              {m.role}: {look.role[locale]}
            </span>
            <h2 className="font-pixel text-h3">{title}</h2>
            <p className="text-small text-secondary">{tagline}</p>
          </div>
          {forks > 0 && (
            <span className="flex shrink-0 items-center gap-1 bg-surface px-2 py-0.5 font-pixel text-small pixel">
              <GitFork weight="bold" aria-hidden="true" /> {forks}
            </span>
          )}
        </div>
        {/* The road: icons on a wavy dashed path, your character at the start. */}
        <div className="relative flex items-end gap-3">
          <div aria-hidden="true" className="flex min-w-0 flex-1 flex-col">
            <div className="relative h-7">
              <AnimatePresence>
                {hover && (
                  <motion.span
                    key="say"
                    initial={reduce ? false : { opacity: 0, y: 6, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute bottom-0 left-0 max-w-full origin-bottom-left truncate bg-surface px-2 py-0.5 font-pixel text-small pixel"
                  >
                    {look.say[locale]}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <div className="relative flex h-24 min-w-0 items-center gap-0 pl-12">
              <motion.span
                className="absolute bottom-3 left-0 origin-bottom"
                animate={
                  reduce ? undefined : hover ? { x: [0, 18, 0] } : look.idle
                }
                transition={
                  hover ? { duration: 1.2, repeat: Infinity } : look.idleT
                }
              >
                <Buddy action={hover ? "walk" : look.pose} className="h-14" />
              </motion.span>
              {shown.map((t, i) => {
                const meta = trackMeta(t, locale);
                return (
                  <span
                    key={t}
                    className="flex items-center"
                    style={{ transform: `translateY(${i % 2 ? 12 : -12}px)` }}
                  >
                    {i > 0 && (
                      <span className="w-3 border-t-[3px] border-dashed border-ink sm:w-5" />
                    )}
                    <motion.span
                      className="grid size-10 place-items-center bg-surface pixel"
                      animate={hover && !reduce ? { y: [0, -6, 0] } : { y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.08,
                        repeat: hover ? Infinity : 0,
                        repeatDelay: 0.6,
                      }}
                    >
                      {meta.icon ? (
                        <TechIcon
                          icon={meta.icon}
                          size={20}
                          color={meta.accent}
                        />
                      ) : (
                        <span className="font-pixel text-small">&gt;_</span>
                      )}
                    </motion.span>
                  </span>
                );
              })}
              {tracks.length > shown.length && (
                <span className="ml-2 font-pixel text-body-lg">
                  +{tracks.length - shown.length}
                </span>
              )}
            </div>
          </div>
          <div className="hidden shrink-0 sm:block">
            <RoadmapScene slug={slug} hover={hover} />
          </div>
        </div>
        <span className="relative flex items-center justify-between font-pixel text-body-lg">
          <span className="text-secondary">{m.stops(tracks.length)}</span>
          <span className="flex items-center gap-1">
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            >
              ▶
            </span>{" "}
            {m.open}
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
