import type { ReactNode } from "react";
import type { Tone } from "@/lib/tokens";
import { cn } from "@/lib/utils";

type PanelProps = {
  title: ReactNode;
  tone?: Tone;
  meta?: ReactNode;
  as?: "div" | "section" | "figure" | "article";
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
} & Pick<React.HTMLAttributes<HTMLElement>, "aria-labelledby" | "aria-label">;

const BAR: Record<Tone, string> = { teal: "var(--teal-400)", coral: "var(--coral-400)", sun: "var(--sun-400)", sky: "var(--sky-500)" };

export function Panel({ title, tone = "teal", meta, as: Tag = "div", className, bodyClassName, children, ...aria }: PanelProps) {
  return (
    <Tag className={cn("pixel flex min-w-0 flex-col bg-surface", className)} {...aria}>
      <div className="flex h-10 shrink-0 items-center gap-2 border-b-[3px] border-ink px-3 font-pixel text-body-lg text-ink" style={{ backgroundColor: BAR[tone] }}>
        <span className="truncate">{title}</span>
        {meta && <span className="ml-auto flex shrink-0 items-center font-semibold">{meta}</span>}
      </div>
      <div className={cn("flex-1 p-5", bodyClassName)}>{children}</div>
    </Tag>
  );
}
