import { cn } from "@/lib/utils";

type BadgeProps = { count: number; inverted?: boolean; className?: string };

export function Badge({ count, inverted, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-pill px-1.5 text-tiny font-semibold tabular-nums",
        inverted ? "bg-surface text-coral-700" : "bg-coral-700 text-on-accent",
        className,
      )}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
