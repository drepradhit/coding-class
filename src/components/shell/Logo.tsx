import { cn } from "@/lib/utils";

/** Mark + wordmark. The mark is the product's own glyph, no gradient or sparkle. */
export function Logo({ withText = true, className }: { withText?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-control bg-teal-700 font-mono text-[13px] font-semibold text-on-dark">
        {"</>"}
      </span>
      {withText && <span className="text-title whitespace-nowrap">Coding Class</span>}
    </span>
  );
}
