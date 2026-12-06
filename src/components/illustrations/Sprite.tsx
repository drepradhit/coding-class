import type { CSSProperties } from "react";
import { AVATAR_H, AVATAR_W, avatarPalette, avatarRows, DEFAULT_AVATAR, type Avatar, type Pose } from "@/lib/avatar";
import { pixelRects } from "@/lib/pixel";
import { cn } from "@/lib/utils";

/** One frame of a character (16×20). Decorative: always next to text that says the same thing. */
export function Sprite({ pose = "idle", avatar = DEFAULT_AVATAR, className, style }: { pose?: Pose; avatar?: Avatar; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={`0 0 ${AVATAR_W} ${AVATAR_H}`} className={cn("pixelated", className)} style={style} aria-hidden="true" focusable="false">
      {pixelRects(avatarRows(avatar, pose), avatarPalette(avatar)).map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </svg>
  );
}
