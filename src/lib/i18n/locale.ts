export const LOCALES = ["id", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_COOKIE = "cc-lang";

export const toLocale = (v: string | undefined | null): Locale => (v === "en" ? "en" : "id");

export const LOCALE_NAME: Record<Locale, string> = { id: "Bahasa Indonesia", en: "English" };

export const fill = (tpl: string, ...args: unknown[]) => tpl.replace(/\{(\d)\}/g, (_, i: string) => String(args[Number(i)]));
