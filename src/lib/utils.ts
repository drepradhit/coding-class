import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Custom type tokens (text-title, text-small, ...) would otherwise be read as text colors.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["control", "card", "panel", "banner", "pill"],
      text: ["display", "h1", "h2", "h3", "title", "body-lg", "body", "small", "tiny", "code"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
