export type NavIconName = "house" | "path" | "pencil" | "code" | "book" | "certificate" | "gear" | "user";

export type NavItem = { href: string; label: string; icon: NavIconName; badgeKey?: "exercises" };

export const SIDEBAR_NAV: NavItem[] = [
  { href: "/dashboard", label: "Beranda", icon: "house" },
  { href: "/belajar", label: "Jalur Belajar", icon: "path" },
  { href: "/karakter", label: "Karakter", icon: "user" },
  { href: "/latihan", label: "Latihan", icon: "pencil", badgeKey: "exercises" },
  { href: "/playground", label: "Playground", icon: "code" },
  { href: "/referensi", label: "Referensi", icon: "book" },
  { href: "/sertifikat", label: "Sertifikat", icon: "certificate" },
  { href: "/pengaturan", label: "Pengaturan", icon: "gear" },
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
