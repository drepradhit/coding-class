"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { DiagramFrame } from "./DiagramFrame";

const OPTIONS = {
  "flex-direction": ["row", "row-reverse", "column", "column-reverse"],
  "justify-content": ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"],
  "align-items": ["stretch", "flex-start", "center", "flex-end"],
  "flex-wrap": ["nowrap", "wrap"],
  gap: ["0", "8px", "16px"],
} as const;
type Prop = keyof typeof OPTIONS;
const DEFAULTS: Record<Prop, string> = { "flex-direction": "row", "justify-content": "flex-start", "align-items": "stretch", "flex-wrap": "nowrap", gap: "8px" };
const SIZES = [
  [56, 32],
  [80, 48],
  [48, 40],
  [72, 56],
];
const TONES = ["bg-teal-300", "bg-coral-400", "bg-sun-400", "bg-sky-500"];

/**
 * MDX: <FlexLab /> shows every control; <FlexLab controls={["justify-content"]} items={3} /> narrows it for one idea at a time.
 * Initial values can be passed as `start={{ "align-items": "center" }}`.
 */
export function FlexLab({ controls = Object.keys(OPTIONS) as Prop[], items = 4, start }: { controls?: Prop[]; items?: number; start?: Partial<Record<Prop, string>> }) {
  const m = useMessages().diagram.flex;
  const reduce = useReducedMotion();
  const [v, setV] = useState<Record<Prop, string>>({ ...DEFAULTS, ...start });
  const column = v["flex-direction"].startsWith("column");
  const stretch = v["align-items"] === "stretch";

  return (
    <DiagramFrame label={m.label}>
      <div className="flex flex-col gap-3">
        {controls.map((p) => (
          <div key={p} role="group" aria-label={p} className="flex flex-wrap items-center gap-1.5 text-small">
            <span className="mr-1 w-full font-mono font-bold sm:w-36">{p}:</span>
            {OPTIONS[p].map((o) => (
              <button
                key={o}
                type="button"
                aria-pressed={v[p] === o}
                onClick={() => setV({ ...v, [p]: o })}
                className={cn("cursor-pointer border-2 border-ink px-2 py-0.5 font-mono", v[p] === o ? "bg-sun-400" : "bg-surface hover:bg-surface-muted")}
              >
                {o}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p aria-hidden="true" className="mt-4 mb-1 font-mono text-tiny text-secondary">
        {m.main} {{ row: "→", "row-reverse": "←", column: "↓", "column-reverse": "↑" }[v["flex-direction"]]} · {m.cross} {column ? "→" : "↓"}
      </p>
      <div
        className="h-56 w-full max-w-sm overflow-hidden border-[3px] border-ink bg-surface-sunken p-2"
        style={{ display: "flex", flexDirection: v["flex-direction"] as "row", justifyContent: v["justify-content"], alignItems: v["align-items"], flexWrap: v["flex-wrap"] as "wrap", gap: v.gap }}
      >
        {Array.from({ length: items }, (_, i) => {
          const [w, h] = SIZES[i % SIZES.length];
          return (
            <motion.div
              key={i}
              layout={!reduce}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={cn("grid shrink place-items-center border-[3px] border-ink font-pixel text-body", TONES[i % TONES.length])}
              style={{ width: column && stretch ? undefined : w, height: !column && stretch ? undefined : h, minWidth: 32, minHeight: 28 }}
            >
              {i + 1}
            </motion.div>
          );
        })}
      </div>
      <pre className="mt-4 mb-0 overflow-x-auto bg-code-bg p-3 font-mono text-on-dark text-small" aria-label={m.code}>
        {`.container {\n  display: flex;\n${controls.map((p) => `  ${p}: ${v[p]};`).join("\n")}\n}`}
      </pre>
    </DiagramFrame>
  );
}
