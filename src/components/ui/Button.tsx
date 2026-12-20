import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "soft" | "accent" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "pixel-btn bg-teal-400 text-ink hover:bg-teal-300",
  secondary: "pixel-btn bg-surface text-ink hover:bg-surface-muted",
  soft: "pixel-btn bg-surface-muted text-ink hover:bg-surface-sunken",
  accent: "pixel-btn bg-sun-400 text-ink hover:bg-sun-50",
  ghost: "text-secondary hover:bg-surface-muted hover:text-primary",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-body max-md:min-h-11",
  md: "h-11 px-5 text-body",
  lg: "h-13 px-7 text-body-lg max-sm:min-h-12 max-sm:h-auto max-sm:px-4 max-sm:py-2",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 font-pixel font-semibold whitespace-nowrap transition-[background-color,color,transform] duration-100 disabled:cursor-not-allowed disabled:opacity-50 max-sm:max-w-full max-sm:text-center max-sm:leading-tight max-sm:whitespace-normal",
    variants[variant],
    sizes[size],
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonClasses(variant, size), className)} {...props} />;
}
