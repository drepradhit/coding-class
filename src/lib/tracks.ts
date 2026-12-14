import {
  siC,
  siCplusplus,
  siCss,
  siDart,
  siDotnet,
  siFigma,
  siGit,
  siGo,
  siHtml5,
  siJavascript,
  siKotlin,
  siLaravel,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPython,
  siReact,
  siRust,
  siSqlite,
  siSwift,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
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
  icon: SimpleIcon | null;
};

const tone = (t: Tone) => ({ tone: t, accent: `var(--${t}-700)` });

// The whole catalog, in display order. Every course is open; none depends on another.
export const TRACKS = {
  "mulai-ngoding": { title: "Mulai Ngoding", titleEn: "Start Coding", category: "basics", ...tone("teal"), icon: null },
  git: { title: "Git & GitHub", category: "basics", ...tone("coral"), icon: siGit },
  dsa: { title: "Struktur Data & Algoritma", titleEn: "Data Structures & Algorithms", category: "basics", ...tone("sky"), icon: null },
  html: { title: "HTML", category: "web", ...tone("coral"), icon: siHtml5 },
  css: { title: "CSS", category: "web", ...tone("sky"), icon: siCss },
  javascript: { title: "JavaScript", category: "web", ...tone("sun"), icon: siJavascript },
  typescript: { title: "TypeScript", category: "web", ...tone("sky"), icon: siTypescript },
  react: { title: "React", category: "web", ...tone("teal"), icon: siReact },
  node: { title: "Node.js", category: "web", ...tone("teal"), icon: siNodedotjs },
  php: { title: "PHP", category: "web", ...tone("coral"), icon: siPhp },
  laravel: { title: "Laravel", category: "web", ...tone("coral"), icon: siLaravel },
  python: { title: "Python", category: "languages", ...tone("sun"), icon: siPython },
  c: { title: "C", category: "languages", ...tone("sky"), icon: siC },
  cpp: { title: "C++", category: "languages", ...tone("sky"), icon: siCplusplus },
  java: { title: "Java", category: "languages", ...tone("coral"), icon: siOpenjdk },
  csharp: { title: "C#", category: "languages", ...tone("teal"), icon: siDotnet },
  go: { title: "Go", category: "languages", ...tone("sky"), icon: siGo },
  rust: { title: "Rust", category: "languages", ...tone("coral"), icon: siRust },
  kotlin: { title: "Kotlin", category: "languages", ...tone("sun"), icon: siKotlin },
  swift: { title: "Swift", category: "languages", ...tone("coral"), icon: siSwift },
  dart: { title: "Dart", category: "languages", ...tone("sky"), icon: siDart },
  sql: { title: "SQL & Database", titleEn: "SQL & Databases", category: "data", ...tone("teal"), icon: siSqlite },
  uiux: { title: "Desain UI/UX", titleEn: "UI/UX Design", category: "design", ...tone("sun"), icon: siFigma },
  cyber: { title: "Pentest Web Aplication", category: "cyber", ...tone("sky"), icon: null },
} satisfies Record<string, TrackMeta>;

export type TrackSlug = keyof typeof TRACKS;

export function trackMeta(slug: string, locale: Locale = "id"): TrackMeta {
  const meta: TrackMeta = (TRACKS as Record<string, TrackMeta>)[slug] ?? TRACKS["mulai-ngoding"];
  return locale === "en" && meta.titleEn ? { ...meta, title: meta.titleEn } : meta;
}
