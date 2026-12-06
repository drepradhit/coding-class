import {
  siCss,
  siGit,
  siGo,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siPhp,
  siPython,
  siReact,
  siRust,
  siSqlite,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import type { Tone } from "@/lib/tokens";

export type TrackMeta = {
  title: string;
  tone: Tone;
  /** CSS ink color for icons and progress, always the tone's -700 */
  accent: string;
  icon: SimpleIcon | null;
};

// One tone per track (DESIGN.md v2 §3).
export const TRACKS = {
  "mulai-ngoding": { title: "Mulai Ngoding", tone: "teal", accent: "var(--teal-700)", icon: null },
  html: { title: "HTML", tone: "coral", accent: "var(--coral-700)", icon: siHtml5 },
  css: { title: "CSS", tone: "sky", accent: "var(--sky-700)", icon: siCss },
  javascript: { title: "JavaScript", tone: "sun", accent: "var(--sun-700)", icon: siJavascript },
  typescript: { title: "TypeScript", tone: "sky", accent: "var(--sky-700)", icon: siTypescript },
  dsa: { title: "Struktur Data & Algoritma", tone: "teal", accent: "var(--teal-700)", icon: null },
  python: { title: "Python", tone: "sun", accent: "var(--sun-700)", icon: siPython },
  sql: { title: "SQL & Database", tone: "teal", accent: "var(--teal-700)", icon: siSqlite },
  react: { title: "React", tone: "sky", accent: "var(--sky-700)", icon: siReact },
  node: { title: "Node.js", tone: "teal", accent: "var(--teal-700)", icon: siNodedotjs },
  php: { title: "PHP & Laravel", tone: "coral", accent: "var(--coral-700)", icon: siPhp },
  rust: { title: "Rust", tone: "coral", accent: "var(--coral-700)", icon: siRust },
  go: { title: "Go", tone: "sky", accent: "var(--sky-700)", icon: siGo },
  git: { title: "Git & GitHub", tone: "coral", accent: "var(--coral-700)", icon: siGit },
} satisfies Record<string, TrackMeta>;

export type TrackSlug = keyof typeof TRACKS;

export function trackMeta(slug: string): TrackMeta {
  return (TRACKS as Record<string, TrackMeta>)[slug] ?? TRACKS["mulai-ngoding"];
}
