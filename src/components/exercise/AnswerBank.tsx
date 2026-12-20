"use client";

import { motion } from "motion/react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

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
  return (
    <div className="flex flex-col gap-2">
      <p className="text-small text-secondary">
        <strong className="font-pixel text-body-lg text-ink">
          {m.exercise.bank}
        </strong>{" "}
        · {help}
      </p>
      <ul className="flex flex-wrap gap-3">
        {chips.map((c, i) => {
          const nth = chips.slice(0, i).filter((x) => x === c).length;
          const placed = used(c, nth);
          return (
            <motion.li
              key={`${c}#${nth}`}
              className="max-w-full motion-reduce:opacity-100! motion-reduce:transform-none!"
              initial={{ opacity: 0, y: 12, scale: 0.8 }}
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
                  "pixel-btn max-w-full cursor-grab bg-surface px-3 py-1.5 text-left font-mono text-[14px] break-all text-ink transition-transform hover:-translate-y-0.5 active:cursor-grabbing max-md:min-h-11 max-md:min-w-11",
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
