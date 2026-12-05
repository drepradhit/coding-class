"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Tabs } from "radix-ui";
import { useState, type ReactNode } from "react";

type Tab = { id: string; label: string; content: ReactNode };

export function FeedTabs({ title, tabs }: { title: string; tabs: Tab[] }) {
  const [value, setValue] = useState(tabs[0]!.id);
  const reduce = useReducedMotion();
  return (
    <Tabs.Root value={value} onValueChange={setValue} className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-h2">{title}</h1>
        <Tabs.List aria-label="Filter materi" className="flex gap-5">
          {tabs.map((t) => (
            <Tabs.Trigger
              key={t.id}
              value={t.id}
              className="cursor-pointer rounded-pill text-small font-medium text-muted transition-colors duration-200 hover:text-primary data-[state=active]:font-semibold data-[state=active]:text-primary"
            >
              {t.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {tabs
          .filter((t) => t.id === value)
          .map((t) => (
            <Tabs.Content key={t.id} value={t.id} forceMount asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.1 : 0.2 }}
                className="flex flex-col gap-4"
              >
                {t.content}
              </motion.div>
            </Tabs.Content>
          ))}
      </AnimatePresence>
    </Tabs.Root>
  );
}
