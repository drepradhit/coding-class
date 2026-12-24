"use client";

import { Tabs } from "radix-ui";
import { useMessages } from "@/components/i18n/I18nProvider";
import type { ReactNode } from "react";

export function CodeTabsClient({ labels, blocks }: { labels: string[]; blocks: ReactNode[] }) {
  const m = useMessages();
  return (
    <Tabs.Root defaultValue="0" className="my-6">
      <Tabs.List aria-label={m.code.pickLang} className="flex gap-1">
        {labels.map((l, i) => (
          <Tabs.Trigger
            key={i}
            value={String(i)}
            className="h-8 cursor-pointer max-md:h-11 rounded-control px-3.5 text-small font-semibold text-secondary data-[state=active]:bg-teal-700 data-[state=active]:text-on-accent"
          >
            {l}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {blocks.map((b, i) => (
        <Tabs.Content key={i} value={String(i)} className="[&>figure]:mt-3">
          {b}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
