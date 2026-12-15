import { ICONS, pixelRects } from "@/lib/pixel";
import { cn } from "@/lib/utils";

export function PixelIcon({ name, size = 18, className }: { name: keyof typeof ICONS; size?: number; className?: string }) {
  const { rows, palette } = ICONS[name];
  const w = rows[0]!.length;
  return (
    <svg viewBox={`0 0 ${w} ${rows.length}`} width={size} height={(size * rows.length) / w} className={cn("pixelated shrink-0", className)} aria-hidden="true" focusable="false">
      {pixelRects(rows, palette).map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </svg>
  );
}
