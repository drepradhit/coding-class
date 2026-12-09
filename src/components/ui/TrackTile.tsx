import { TechIcon } from "@/components/shell/TechIcon";
import { trackMeta } from "@/lib/tracks";
import type { Tone } from "@/lib/tokens";
import { cn } from "@/lib/utils";

/** Solid fill + logo colour per tone. Yellow is light, so its logo goes ink; the rest get white. */
const BLOCK: Record<Tone, { bg: string; fg: string }> = {
  teal: { bg: "var(--teal-400)", fg: "#ffffff" },
  coral: { bg: "var(--coral-400)", fg: "#ffffff" },
  sun: { bg: "var(--sun-400)", fg: "var(--ink)" },
  sky: { bg: "var(--sky-500)", fg: "#ffffff" },
};

/** The solid block fill + inset highlight used everywhere a logo sits in a tone block. */
export function blockColors(tone: Tone) {
  return BLOCK[tone] ?? BLOCK.teal;
}
export const BLOCK_INSET = "inset 0 -4px 0 0 rgb(31 32 64 / 0.22), inset 0 4px 0 0 rgb(255 255 255 / 0.4)";

/** Signature element: a solid pixel block in the track's tone holding its logo — a little
 * game "?" box. Used everywhere a track is named (cards, sidebar, hero). */
export function TrackTile({ track, size = 44, className }: { track: string; size?: number; className?: string }) {
  const meta = trackMeta(track);
  const block = BLOCK[meta.tone as Tone] ?? BLOCK.teal;
  return (
    <span
      aria-hidden="true"
      className={cn("grid shrink-0 place-items-center", className)}
      style={{
        width: size,
        height: size,
        backgroundColor: block.bg,
        boxShadow: `var(--pixel-outline), ${BLOCK_INSET}`,
      }}
    >
      <TechIcon icon={meta.icon} size={Math.round(size * 0.5)} color={block.fg} />
    </span>
  );
}
