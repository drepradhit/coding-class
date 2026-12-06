import { pixelRects, SPRITE, SPRITE_PALETTE } from "@/lib/pixel";
import { cn } from "@/lib/utils";

export type SpriteMood = keyof typeof SPRITE;

/** The pixel buddy (16×18). Decorative: always next to text that says the same thing. */
export function Sprite({ mood = "idle", className }: { mood?: SpriteMood; className?: string }) {
  return (
    <svg viewBox="0 0 16 18" className={cn("pixelated", className)} aria-hidden="true" focusable="false">
      {pixelRects(SPRITE[mood], SPRITE_PALETTE).map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </svg>
  );
}
