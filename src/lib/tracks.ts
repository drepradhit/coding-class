import type { Locale } from "@/lib/i18n/locale";
import type { Tone } from "@/lib/tokens";

export const CATEGORIES = ["basics", "web", "languages", "data", "design", "cyber"] as const;
export type Category = (typeof CATEGORIES)[number];

export type TrackMeta = {
  title: string;
  /** English title when it differs from `title`. */
  titleEn?: string;
  category: Category;
  tone: Tone;
  /** CSS ink color for icons and progress, always the tone's -700 */
  accent: string;
};

const tone = (t: Tone) => ({ tone: t, accent: `var(--${t}-700)` });

// The whole catalog, in display order. Every course is open; none depends on another.
export const TRACKS = {
  "mulai-ngoding": { title: "Mulai Ngoding", titleEn: "Start Coding", category: "basics", ...tone("teal") },
  git: { title: "Git & GitHub", category: "basics", ...tone("coral") },
  dsa: { title: "Struktur Data & Algoritma", titleEn: "Data Structures & Algorithms", category: "basics", ...tone("sky") },
  html: { title: "HTML", category: "web", ...tone("coral") },
  css: { title: "CSS", category: "web", ...tone("sky") },
  javascript: { title: "JavaScript", category: "web", ...tone("sun") },
  typescript: { title: "TypeScript", category: "web", ...tone("sky") },
  react: { title: "React", category: "web", ...tone("teal") },
  node: { title: "Node.js", category: "web", ...tone("teal") },
  php: { title: "PHP", category: "web", ...tone("coral") },
  laravel: { title: "Laravel", category: "web", ...tone("coral") },
  python: { title: "Python", category: "languages", ...tone("sun") },
  c: { title: "C", category: "languages", ...tone("sky") },
  cpp: { title: "C++", category: "languages", ...tone("sky") },
  java: { title: "Java", category: "languages", ...tone("coral") },
  csharp: { title: "C#", category: "languages", ...tone("teal") },
  go: { title: "Go", category: "languages", ...tone("sky") },
  rust: { title: "Rust", category: "languages", ...tone("coral") },
  kotlin: { title: "Kotlin", category: "languages", ...tone("sun") },
  swift: { title: "Swift", category: "languages", ...tone("coral") },
  dart: { title: "Dart", category: "languages", ...tone("sky") },
  sql: { title: "SQL & Database", titleEn: "SQL & Databases", category: "data", ...tone("teal") },
  uiux: { title: "Desain UI/UX", titleEn: "UI/UX Design", category: "design", ...tone("sun") },
  cyber: { title: "Pentest Web Aplication", category: "cyber", ...tone("sky") },
} satisfies Record<string, TrackMeta>;

export type TrackSlug = keyof typeof TRACKS;

export function trackMeta(slug: string, locale: Locale = "id"): TrackMeta {
  const meta: TrackMeta = (TRACKS as Record<string, TrackMeta>)[slug] ?? TRACKS["mulai-ngoding"];
  return locale === "en" && meta.titleEn ? { ...meta, title: meta.titleEn } : meta;
}
