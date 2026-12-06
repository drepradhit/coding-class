import type { ReactNode } from "react";
import { getMessages } from "@/lib/i18n/server";

/** Static output for code that can't run in the browser. A div, not <pre>: MDX wraps the text in <p>. */
export async function Output({ children }: { children: ReactNode }) {
  const m = await getMessages();
  return (
    <figure className="my-6 overflow-hidden pixel bg-surface-muted">
      <figcaption className="px-4 pt-3 text-tiny text-secondary">{m.code.output}</figcaption>
      <div className="overflow-x-auto px-5 pt-2 pb-4 font-mono text-code whitespace-pre-wrap [&>p]:m-0">{children}</div>
    </figure>
  );
}
