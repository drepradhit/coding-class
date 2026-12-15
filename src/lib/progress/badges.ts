import { TRACKS, trackMeta } from "@/lib/tracks";
import type { Locale } from "@/lib/i18n/locale";

export const FIXED_BADGES = ["hello-world", "latihan-pertama", "boss-pertama", "streak-7"] as const;

export type BadgeView = { id: string; label: string; earned: boolean };

type Texts = { badge: Record<string, string>; courseBadge: (course: string) => string };

export function allBadges(earned: string[], t: Texts, locale: Locale): BadgeView[] {
  const has = new Set(earned);
  const fixed = FIXED_BADGES.map((id) => ({ id, label: t.badge[id] ?? id, earned: has.has(id) }));
  const course = Object.keys(TRACKS).map((slug) => {
    const id = `lulus-${slug}`;
    return { id, label: t.courseBadge(trackMeta(slug, locale).title), earned: has.has(id) };
  });
  return [...fixed, ...course];
}
