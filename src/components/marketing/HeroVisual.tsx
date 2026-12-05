"use client";

import { Fire, Play } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { siCss, siHtml5, siJavascript } from "simple-icons";
import { TechIcon } from "@/components/shell/TechIcon";

const ease = [0.22, 1, 0.36, 1] as const;

/** Decorative product collage: cards land one by one with a slight tilt (DESIGN.md §5.2). */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const enter = (i: number, rotate: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24, rotate: rotate * 2 },
    animate: { opacity: 1, y: 0, rotate },
    transition: { duration: reduce ? 0.15 : 0.6, delay: reduce ? 0 : 0.15 + i * 0.12, ease },
  });
  const float = (d: number) => (reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: d, repeat: Infinity, ease: "easeInOut" as const } });

  return (
    <div aria-hidden="true" className="relative mx-auto h-[420px] w-full max-w-[520px] select-none sm:h-[460px]">
      <motion.div {...enter(0, -5)} className="absolute top-6 left-0 w-[78%] rounded-card bg-pastel-peach p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-pill bg-surface">
            <TechIcon icon={siHtml5} size={20} color="var(--track-html)" />
          </span>
          <span>
            <span className="block text-title">Heading & Paragraf</span>
            <span className="text-tiny text-secondary">HTML · Teks & Format</span>
          </span>
        </div>
        <div className="mt-4 flex gap-2">
          <span className="h-20 flex-1 rounded-media bg-surface" />
          <span className="h-20 flex-[2] rounded-media bg-surface/70" />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-small text-secondary">8 menit · 3 latihan</span>
          <span className="rounded-pill bg-accent-pink px-3 py-1.5 text-small font-semibold">Lanjut</span>
        </div>
      </motion.div>

      <motion.div {...enter(1, 4)} className="absolute top-[54%] right-0 w-[72%] rounded-card bg-code p-5 shadow-float">
        <div className="flex items-center justify-between">
          <span className="rounded-pill bg-white/10 px-2.5 py-0.5 text-tiny text-on-dark">HTML</span>
          <span className="flex items-center gap-1 rounded-pill bg-surface px-2.5 py-1 text-tiny text-ink">
            <Play weight="fill" size={10} /> Coba Sendiri
          </span>
        </div>
        <pre className="mt-3 font-mono text-[13px] leading-relaxed text-on-dark">
          <span className="text-code-tag">{"<h1>"}</span>Halo, Budi!<span className="text-code-tag">{"</h1>"}</span>
          {"\n"}
          <span className="text-code-tag">{"<p>"}</span>Kode pertamaku<span className="text-code-tag">{"</p>"}</span>
        </pre>
      </motion.div>

      <motion.span {...enter(2, -8)} className="absolute top-[72%] left-[4%] rounded-pill bg-accent-pink px-4 py-2 text-small font-bold shadow-float">
        +20 XP
      </motion.span>

      <motion.span {...enter(3, 6)} className="absolute right-[6%] bottom-0 flex items-center gap-2 rounded-pill bg-surface px-4 py-2.5 text-small font-semibold shadow-float">
        <Fire weight="fill" size={18} color="var(--accent-orange)" /> Streak 3 hari
      </motion.span>

      {[
        { icon: siJavascript, cls: "-top-2 right-[18%]", d: 6 },
        { icon: siCss, cls: "top-[56%] left-[2%]", d: 7 },
      ].map((b) => (
        <motion.span
          key={b.icon.slug}
          {...float(b.d)}
          className={`absolute grid size-14 place-items-center rounded-pill bg-surface shadow-[var(--ring-avatar),var(--shadow-float)] ${b.cls}`}
        >
          <TechIcon icon={b.icon} size={26} />
        </motion.span>
      ))}
    </div>
  );
}
