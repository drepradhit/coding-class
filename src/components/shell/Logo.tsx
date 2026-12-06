import { cn } from "@/lib/utils";

/** Mark + wordmark. The mark is a pixel prompt block, the wordmark speaks in the game font. */
export function Logo({ withText = true, className }: { withText?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span aria-hidden="true" className="pixel-btn grid size-9 shrink-0 place-items-center bg-teal-400 font-pixel text-body font-bold text-ink">
        {">_"}
      </span>
      {withText && <span className="font-pixel text-h3 font-bold whitespace-nowrap text-ink">Coding Class</span>}
    </span>
  );
}
