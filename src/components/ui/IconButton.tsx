import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { "aria-label": string };

export function IconButton({ className, type = "button", ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "pixel-btn inline-flex size-10 shrink-0 cursor-pointer items-center justify-center bg-surface text-ink transition-[background-color,transform] duration-100 hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}
