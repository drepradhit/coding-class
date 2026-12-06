import type { ReactNode } from "react";

/** Wraps a markdown ordered list and renders numbered pixel boxes. */
export function Steps({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 [&_ol]:m-0 [&_ol]:flex [&_ol]:list-none [&_ol]:flex-col [&_ol]:gap-4 [&_ol]:p-0 [&_ol]:[counter-reset:step] [&_ol>li]:relative [&_ol>li]:pl-12 [&_ol>li]:[counter-increment:step] [&_ol>li]:before:absolute [&_ol>li]:before:top-0 [&_ol>li]:before:left-0 [&_ol>li]:before:grid [&_ol>li]:before:size-8 [&_ol>li]:before:place-items-center [&_ol>li]:before:bg-sun-400 [&_ol>li]:before:font-pixel [&_ol>li]:before:text-body-lg [&_ol>li]:before:shadow-[var(--pixel-outline)] [&_ol>li]:before:content-[counter(step)]">
      {children}
    </div>
  );
}
