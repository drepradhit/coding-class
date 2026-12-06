import type { Locale } from "@/lib/i18n/locale";
import type { Progress } from "./store";
import { jakartaDate } from "./streak";


/** Learning events (lessons finished, exercises passed) per Asia/Jakarta day, oldest first. */
export function activityByDay(p: Pick<Progress, "completedLessons" | "exercises">, nowIso: string, days = 7, locale: Locale = "id") {
  const weekday = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", { weekday: "short", timeZone: "UTC" });
  const counts = new Map<string, number>();
  const add = (iso: string) => counts.set(jakartaDate(iso), (counts.get(jakartaDate(iso)) ?? 0) + 1);
  Object.values(p.completedLessons).forEach(add);
  Object.values(p.exercises).forEach((e) => e.status === "passed" && add(e.at));

  const today = new Date(`${jakartaDate(nowIso)}T00:00:00Z`);
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - (days - 1 - i));
    const date = d.toISOString().slice(0, 10);
    return { date, label: weekday.format(d), count: counts.get(date) ?? 0 };
  });
}
