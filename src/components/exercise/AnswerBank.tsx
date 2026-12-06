"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/** Answer chips: drag one onto its spot, or click it to place it (works on touch and keyboard too). */
export function AnswerBank({ chips, used, help, onPick }: { chips: string[]; used?: (chip: string) => boolean; help: string; onPick: (chip: string) => void }) {
  const m = useMessages();
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-col gap-2">
      <p className="text-small text-secondary">
        <strong className="font-pixel text-body-lg text-ink">{m.exercise.bank}</strong> · {help}
      </p>
      <ul className="flex flex-wrap gap-2">
        {chips.map((c, i) => (
          <motion.li
            key={c}
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 500, damping: 24, delay: i * 0.05 }}
          >
            <button
              type="button"
              draggable
              onDragStart={(ev) => {
                ev.dataTransfer.setData("text/plain", c);
                ev.dataTransfer.effectAllowed = "copy";
              }}
              onClick={() => onPick(c)}
              aria-label={m.exercise.chipUse(c)}
              className={cn(
                "pixel-btn cursor-grab bg-surface px-3 py-1.5 font-mono text-[14px] text-ink transition-transform hover:-translate-y-0.5 active:cursor-grabbing",
                used?.(c) && "bg-surface-sunken text-secondary",
              )}
            >
              {c}
            </button>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
