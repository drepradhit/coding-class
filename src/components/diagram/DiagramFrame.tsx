import type { ReactNode } from "react";

/** Shared shell for interactive lesson diagrams: a labelled pixel panel with an optional hint line. */
export function DiagramFrame({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <figure className="pixel my-8 bg-surface">
      <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b-[3px] border-ink bg-sun-50 px-4 py-2">
        <span className="font-pixel text-body-lg">{label}</span>
        {hint && <span className="text-small text-secondary">{hint}</span>}
      </figcaption>
      <div className="p-4">{children}</div>
    </figure>
  );
}
