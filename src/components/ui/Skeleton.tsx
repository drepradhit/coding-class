import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-media bg-surface-sunken after:absolute after:inset-0 after:-translate-x-full after:animate-[shimmer_1.6s_ease-in-out_infinite] after:bg-linear-to-r after:from-transparent after:via-surface/70 after:to-transparent",
        className,
      )}
    />
  );
}
