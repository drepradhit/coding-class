"use client";

import { Tabs } from "radix-ui";
import { Children, isValidElement, type ReactNode } from "react";
import type { CodePreProps } from "@/components/code/CodeBlock";

/** Same example in several languages: each child is a fenced code block. */
export function CodeTabs({ children }: { children: ReactNode }) {
  const blocks = Children.toArray(children).filter(isValidElement<CodePreProps>);
  const langs = blocks.map((b, i) => b.props["data-lang"] ?? `Kode ${i + 1}`);
  return (
    <Tabs.Root defaultValue="0" className="my-6">
      <Tabs.List aria-label="Pilih bahasa" className="flex gap-1">
        {langs.map((l, i) => (
          <Tabs.Trigger
            key={i}
            value={String(i)}
            className="h-8 cursor-pointer rounded-pill px-3.5 text-small font-semibold text-secondary data-[state=active]:bg-ink data-[state=active]:text-on-dark"
          >
            {l.toUpperCase()}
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
