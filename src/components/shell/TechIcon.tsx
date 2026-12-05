import { Compass } from "@phosphor-icons/react/dist/ssr";
import type { SimpleIcon } from "simple-icons";

type TechIconProps = { icon: SimpleIcon | null; size?: number; color?: string; className?: string };

/** Brand logo from simple-icons; tracks without a brand logo fall back to a Phosphor glyph. */
export function TechIcon({ icon, size = 20, color, className }: TechIconProps) {
  if (!icon) return <Compass weight="fill" size={size} color={color} className={className} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path d={icon.path} fill={color ?? `#${icon.hex}`} />
    </svg>
  );
}
