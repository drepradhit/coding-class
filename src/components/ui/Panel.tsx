import type { ReactNode } from "react";
import type { Tone } from "@/lib/tokens";
import { cn } from "@/lib/utils";

type PanelProps = {
  /** File name shown in the header tab, e.g. "progres.json". */
  file: string;
  tone?: Tone;
  /** Right side of the header: a link, a count, a button. */
  meta?: ReactNode;
  as?: "div" | "section" | "figure" | "article";
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
} & Pick<React.HTMLAttributes<HTMLElement>, "aria-labelledby" | "aria-label">;

/** Signature container (DESIGN.md v3): an editor pane with its file name as the header tab. */
export function Panel({ file, tone = "teal", meta, as: Tag = "div", className, bodyClassName, children, ...aria }: PanelProps) {
  return (
    <Tag className={cn("flex min-w-0 flex-col overflow-hidden rounded-panel border border-border bg-surface", className)} {...aria}>
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-border bg-page pr-3 font-mono text-tiny text-muted">
        {/* The tab overlaps the header's bottom line so it joins the body, like an open editor tab. */}
        <span className="-mb-px flex h-[calc(100%+1px)] items-center gap-2 border-r border-border bg-surface px-3 text-secondary">
          <span aria-hidden="true" className="size-2 rounded-[2px]" style={{ backgroundColor: `var(--${tone}-700)` }} />
          {file}
        </span>
        {meta && <span className="ml-auto flex items-center">{meta}</span>}
      </div>
      <div className={cn("flex-1 p-5", bodyClassName)}>{children}</div>
    </Tag>
  );
}
