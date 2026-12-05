import type { ReactNode } from "react";

/** Static output for code that can't run in the browser. A div, not <pre>: MDX wraps the text in <p>. */
export function Output({ children }: { children: ReactNode }) {
  return (
    <figure className="my-6 overflow-hidden rounded-media bg-surface-muted">
      <figcaption className="px-4 pt-3 text-tiny text-secondary">Output</figcaption>
      <div className="overflow-x-auto px-5 pt-2 pb-4 font-mono text-code whitespace-pre-wrap [&>p]:m-0">{children}</div>
    </figure>
  );
}
