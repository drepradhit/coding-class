import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "soft" | "accent" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-on-dark hover:bg-ink-hover",
  secondary: "bg-surface border border-border text-primary hover:bg-surface-muted",
  soft: "bg-surface-muted text-primary hover:bg-surface-sunken",
  accent: "bg-accent-pink text-ink hover:bg-accent-pink/85",
  ghost: "text-muted hover:text-primary",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-small",
  md: "h-11 px-6 text-body",
  lg: "h-13 px-7 text-body",
};

// Shared so <a>/<Link> can look like a button without nesting interactive elements.
export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill font-semibold whitespace-nowrap transition-transform duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100",
    variants[variant],
    sizes[size],
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonClasses(variant, size), className)} {...props} />;
}
