"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

/**
 * Answer chips: drag one onto its spot, or click it to place it (works on touch and keyboard too).
 * Clicking a chip that's already placed takes it back out. The same answer can appear more than once;
 * `used(chip, nth)` asks whether the nth copy of that chip is placed.
 */
export function AnswerBank({
  chips,
  used,
  help,
  onPick,
}: {
  chips: string[];
  used: (chip: string, nth: number) => boolean;
  help: string;
  onPick: (chip: string, placed: boolean) => void;
}) {
  const m = useMessages();
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-col gap-2">
      <p className="text-small text-secondary">
        <strong className="font-pixel text-body-lg text-ink">
          {m.exercise.bank}
        </strong>{" "}
        · {help}
      </p>
      <ul className="flex flex-wrap gap-2">
        {chips.map((c, i) => {
          const nth = chips.slice(0, i).filter((x) => x === c).length;
          const placed = used(c, nth);
          return (
            <motion.li
              key={`${c}#${nth}`}
              className="max-w-full"
              initial={reduce ? false : { opacity: 0, y: 12, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 24,
                delay: i * 0.05,
              }}
            >
              <button
                type="button"
                draggable
                onDragStart={(ev) => {
                  ev.dataTransfer.setData("text/plain", c);
                  ev.dataTransfer.effectAllowed = "copy";
                }}
                onClick={() => onPick(c, placed)}
                aria-pressed={placed}
                aria-label={
                  placed ? m.exercise.chipRemove(c) : m.exercise.chipUse(c)
                }
                className={cn(
                  "pixel-btn max-w-full cursor-grab bg-surface px-3 py-1.5 text-left font-mono text-[14px] break-all text-ink transition-transform hover:-translate-y-0.5 active:cursor-grabbing",
                  placed && "bg-surface-sunken text-secondary",
                )}
              >
                {c}
              </button>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
