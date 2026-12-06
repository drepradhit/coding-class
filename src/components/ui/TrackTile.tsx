import { TechIcon } from "@/components/shell/TechIcon";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

/** Signature element: a soft tile in the track's tone holding its logo (DESIGN.md v2 §1). */
export function TrackTile({ track, size = 44, className }: { track: string; size?: number; className?: string }) {
  const meta = trackMeta(track);
  return (
    <span
      aria-hidden="true"
      className={cn("grid shrink-0 place-items-center rounded-control", className)}
      style={{ width: size, height: size, backgroundColor: `var(--${meta.tone}-50)` }}
    >
      <TechIcon icon={meta.icon} size={Math.round(size * 0.46)} color={meta.accent} />
    </span>
  );
}
