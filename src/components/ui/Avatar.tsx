import { cn } from "@/lib/utils";

type AvatarProps = { name: string; size?: number; className?: string };

/** Initials placeholder until real profile photos exist (Fase 2 login). */
export function Avatar({ name, size = 36, className }: AvatarProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  return (
    <span
      aria-hidden="true"
      className={cn("inline-grid shrink-0 place-items-center rounded-pill bg-pastel-pink font-bold text-ink", className)}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials || "?"}
    </span>
  );
}
