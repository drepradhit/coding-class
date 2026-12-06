import { cn } from "@/lib/utils";

/** Mark + wordmark. The mark is a prompt: where you type your first command. */
export function Logo({ withText = true, className }: { withText?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-control bg-teal-700 font-mono text-[13px] font-bold text-on-accent">
        {">_"}
      </span>
      {withText && <span className="font-mono text-title font-bold tracking-tight whitespace-nowrap">coding_class</span>}
    </span>
  );
}
