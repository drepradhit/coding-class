import { TerminalMark } from "./TerminalMark";
import { cn } from "@/lib/utils";

/** Mark + wordmark. The mark is a pixel prompt block, the wordmark speaks in the game font. */
export function Logo({ withText = true, className }: { withText?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <TerminalMark />
      {withText && <span className="font-pixel text-h3 font-bold whitespace-nowrap text-ink">Coding Class</span>}
    </span>
  );
}
