import { cn } from "@/lib/utils";

/** Text mark placeholder: no final logo has been supplied yet. */
export function Logo({ size = 52, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-grid shrink-0 place-items-center rounded-[30%] bg-pastel-purple font-mono font-semibold text-ink", className)}
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {"</>"}
    </span>
  );
}
