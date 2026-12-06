export type NavIconName = "house" | "path" | "flag" | "pencil" | "code" | "book" | "certificate" | "gear" | "user" | "hero";

import type { Messages } from "@/lib/i18n/messages";

export type NavItem = { href: string; label: keyof Messages["nav"]; icon: NavIconName; badgeKey?: "exercises" };

export const SIDEBAR_NAV: NavItem[] = [
  { href: "/dashboard", label: "home", icon: "house" },
  { href: "/belajar", label: "learn", icon: "path" },
  { href: "/roadmap", label: "roadmap", icon: "flag" },
  { href: "/karakter", label: "character", icon: "hero" },
  { href: "/latihan", label: "exercises", icon: "pencil", badgeKey: "exercises" },
  { href: "/playground", label: "playground", icon: "code" },
  { href: "/referensi", label: "reference", icon: "book" },
  { href: "/sertifikat", label: "certificate", icon: "certificate" },
  { href: "/pengaturan", label: "settings", icon: "gear" },
];

export const TAB_NAV: NavItem[] = [
  { href: "/dashboard", label: "home", icon: "house" },
  { href: "/belajar", label: "learnShort", icon: "path" },
  { href: "/latihan", label: "exercises", icon: "pencil" },
  { href: "/playground", label: "playground", icon: "code" },
  { href: "/pengaturan", label: "profile", icon: "user" },
];

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Routes that need the width: lesson pages and the playground collapse the sidebar to icons. */
export function isRailRoute(pathname: string) {
  return /^\/belajar\/[^/]+\/.+/.test(pathname) || pathname.startsWith("/playground");
}
