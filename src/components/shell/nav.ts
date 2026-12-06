export type NavIconName = "house" | "path" | "pencil" | "code" | "book" | "certificate" | "gear" | "user";

/** `file` is how the item shows in the explorer; `ext` is drawn muted and hidden from screen readers. */
export type NavItem = { href: string; label: string; icon: NavIconName; file?: string; ext?: string; badgeKey?: "exercises" };

export const SIDEBAR_NAV: NavItem[] = [
  { href: "/dashboard", label: "Beranda", file: "beranda", ext: ".md", icon: "house" },
  { href: "/belajar", label: "Jalur Belajar", file: "jalur-belajar", ext: "/", icon: "path" },
  { href: "/latihan", label: "Latihan", file: "latihan", ext: "/", icon: "pencil", badgeKey: "exercises" },
  { href: "/playground", label: "Playground", file: "playground", ext: ".html", icon: "code" },
  { href: "/referensi", label: "Referensi", file: "referensi", ext: "/", icon: "book" },
  { href: "/sertifikat", label: "Sertifikat", file: "sertifikat", ext: ".pdf", icon: "certificate" },
  { href: "/pengaturan", label: "Pengaturan", file: "pengaturan", ext: ".json", icon: "gear" },
];

export const TAB_NAV: NavItem[] = [
  { href: "/dashboard", label: "Beranda", icon: "house" },
  { href: "/belajar", label: "Belajar", icon: "path" },
  { href: "/latihan", label: "Latihan", icon: "pencil" },
  { href: "/playground", label: "Playground", icon: "code" },
  { href: "/pengaturan", label: "Profil", icon: "user" },
];

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Routes that need the width: lesson pages and the playground collapse the sidebar to icons. */
export function isRailRoute(pathname: string) {
  return /^\/belajar\/[^/]+\/.+/.test(pathname) || pathname.startsWith("/playground");
}
