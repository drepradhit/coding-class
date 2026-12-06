import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { "aria-label": string };

export function IconButton({ className, type = "button", ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-control border border-border bg-surface text-secondary transition-[background-color,color,transform] duration-150 hover:bg-surface-muted hover:text-primary active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}
