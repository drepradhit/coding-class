import { cn } from "@/lib/utils";

type AvatarProps = { name: string; size?: number; className?: string };

/** Initials avatar until real profile photos exist (Fase 2 login). */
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
      className={cn("pixel inline-grid shrink-0 place-items-center bg-sun-400 font-pixel font-bold text-ink", className)}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials || "?"}
    </span>
  );
}
