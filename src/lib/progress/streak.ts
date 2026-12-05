export type Streak = { current: number; best: number; lastActiveDate: string };

const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" });

/** Calendar date ("YYYY-MM-DD") in Asia/Jakarta, so the streak flips at midnight WIB. */
export const jakartaDate = (iso: string) => fmt.format(new Date(iso));

function previousDay(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function nextStreak(streak: Streak, nowIso: string): Streak {
  const today = jakartaDate(nowIso);
  if (streak.lastActiveDate === today) return streak;
  const current = streak.lastActiveDate === previousDay(today) ? streak.current + 1 : 1;
  return { current, best: Math.max(streak.best, current), lastActiveDate: today };
}
