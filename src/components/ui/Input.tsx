import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-control border border-border bg-surface px-4 text-body text-primary transition-colors placeholder:text-muted hover:border-teal-300 focus-visible:border-teal-700 focus-visible:shadow-[0_0_0_3px_var(--teal-50)] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
