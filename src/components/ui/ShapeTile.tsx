import Image from "next/image";
import type { ReactNode } from "react";
import type { Tone } from "@/lib/tokens";
import { cn } from "@/lib/utils";

type ShapeTileProps = {
  shape: "scallop" | "circle" | "squircle" | "image";
  label: string;
  tone?: Tone;
  icon?: ReactNode;
  imageSrc?: string;
  size?: number;
  className?: string;
};

// 12 outward arcs around a circle, computed once.
const SCALLOP_PATH = (() => {
  const n = 12;
  const r = 42;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
  });
  return `M ${pts[0]} ${pts.map((_, i) => `A 11.5 11.5 0 0 1 ${pts[(i + 1) % n]}`).join(" ")} Z`;
})();

export function ShapeTile({
  shape,
  label,
  tone = "pastel-blue",
  icon,
  imageSrc,
  size = 110,
  className,
}: ShapeTileProps) {
  const fill = `var(--${tone})`;
  return (
    <div
      className={cn("relative grid shrink-0 place-items-center text-ink", className)}
      style={{ width: size, height: size }}
    >
      {shape === "scallop" && (
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
          <path d={SCALLOP_PATH} fill={fill} />
        </svg>
      )}
      {shape === "circle" && (
        <span className="absolute inset-0 rounded-pill" style={{ backgroundColor: fill }} />
      )}
      {shape === "squircle" && (
        <span className="absolute inset-0 rounded-card" style={{ backgroundColor: fill }} />
      )}
      {shape === "image" && imageSrc && (
        <Image
          src={imageSrc}
          alt=""
          width={size}
          height={size}
          loading="eager"
          className="absolute inset-0 size-full rounded-pill object-cover"
        />
      )}
      <span
        className={cn(
          "relative flex flex-col items-center gap-1 text-small font-semibold [&_svg]:size-5",
          shape === "image" && "mt-auto mb-3 rounded-pill bg-surface px-2.5 py-0.5",
        )}
      >
        {shape !== "image" && icon}
        {label}
      </span>
    </div>
  );
}
