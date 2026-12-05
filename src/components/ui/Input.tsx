import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-pill bg-surface-muted px-5 text-body text-primary placeholder:text-secondary focus:bg-surface focus-visible:shadow-[0_0_0_2px_var(--ink)] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
