const rtf = new Intl.RelativeTimeFormat("id", { numeric: "auto" });
const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

/** "2 jam yang lalu", "kemarin", "baru saja". */
export function timeAgo(iso: string, now = Date.now()) {
  const sec = (new Date(iso).getTime() - now) / 1000;
  for (const [unit, size] of UNITS) if (Math.abs(sec) >= size) return rtf.format(Math.round(sec / size), unit);
  return "baru saja";
}
