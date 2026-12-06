import type { ReactNode } from "react";
import type { Tone } from "@/lib/tokens";

/** Two things side by side with a VS badge between them. Markdown lists inside each side get ✓/✗ marks via `good`. */
export function Compare({ children }: { children: ReactNode }) {
  return (
    <div className="relative my-8 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
      {children}
      <span aria-hidden="true" className="pixel absolute top-1/2 left-1/2 hidden -translate-1/2 bg-ink px-2 font-pixel text-body-lg text-on-dark md:block">
        VS
      </span>
    </div>
  );
}

export function Side({ title, tone = "teal", good, children }: { title: string; tone?: Tone; good?: boolean; children: ReactNode }) {
  return (
    <section className="pixel flex flex-col bg-surface">
      <h4 className="m-0 border-b-[3px] border-ink px-4 py-2 font-pixel text-h3" style={{ backgroundColor: `var(--${tone}-50)` }}>
        {title}
      </h4>
      <div
        className={
          "px-4 py-3 text-body [&_ul]:m-0 [&_ul]:flex [&_ul]:list-none [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:p-0 [&_li]:relative [&_li]:pl-7 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:font-pixel " +
          (good === undefined ? "[&_li]:before:content-['▶']" : good ? "[&_li]:before:text-teal-700 [&_li]:before:content-['✓']" : "[&_li]:before:text-coral-700 [&_li]:before:content-['✗']")
        }
      >
        {children}
      </div>
    </section>
  );
}
