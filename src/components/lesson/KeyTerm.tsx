"use client";

import { Popover } from "radix-ui";
import type { ReactNode } from "react";

/** Inline term with a tap/click definition (works on touch, unlike hover tooltips). */
export function KeyTerm({ term, children }: { term: string; children: ReactNode }) {
  return (
    <Popover.Root>
      <Popover.Trigger className="cursor-help rounded-pill font-semibold underline decoration-dotted decoration-2 underline-offset-4">
        {term}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          sideOffset={6}
          className="z-50 max-w-72 animate-pop-in rounded-media bg-ink px-4 py-3 text-small text-on-dark shadow-float"
        >
          <strong className="block">{term}</strong>
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
