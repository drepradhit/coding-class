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
import type { Pastel } from "@/lib/tokens";

export type TrackMeta = {
  title: string;
  pastel: Pastel;
  /** CSS color from globals.css, e.g. "var(--track-html)" */
  accent: string;
  icon: SimpleIcon | null;
};

// Pastel + accent pairs from DESIGN.md §3.2.
export const TRACKS = {
  "mulai-ngoding": { title: "Mulai Ngoding", pastel: "pastel-mint", accent: "var(--track-mulai)", icon: null },
  html: { title: "HTML", pastel: "pastel-peach", accent: "var(--track-html)", icon: siHtml5 },
  css: { title: "CSS", pastel: "pastel-blue", accent: "var(--track-css)", icon: siCss },
  javascript: { title: "JavaScript", pastel: "pastel-cream", accent: "var(--track-javascript)", icon: siJavascript },
  typescript: { title: "TypeScript", pastel: "pastel-blue", accent: "var(--track-typescript)", icon: siTypescript },
  dsa: { title: "Struktur Data & Algoritma", pastel: "pastel-purple", accent: "var(--track-dsa)", icon: null },
  python: { title: "Python", pastel: "pastel-cream", accent: "var(--track-python)", icon: siPython },
  sql: { title: "SQL & Database", pastel: "pastel-mint", accent: "var(--track-sql)", icon: siSqlite },
  react: { title: "React", pastel: "pastel-cyan", accent: "var(--track-react)", icon: siReact },
  node: { title: "Node.js", pastel: "pastel-mint", accent: "var(--track-node)", icon: siNodedotjs },
  php: { title: "PHP & Laravel", pastel: "pastel-pink", accent: "var(--track-php)", icon: siPhp },
  rust: { title: "Rust", pastel: "pastel-peach", accent: "var(--track-rust)", icon: siRust },
  go: { title: "Go", pastel: "pastel-cyan", accent: "var(--track-go)", icon: siGo },
  git: { title: "Git & GitHub", pastel: "pastel-peach", accent: "var(--track-git)", icon: siGit },
} satisfies Record<string, TrackMeta>;

export type TrackSlug = keyof typeof TRACKS;

export function trackMeta(slug: string): TrackMeta {
  return (TRACKS as Record<string, TrackMeta>)[slug] ?? TRACKS["mulai-ngoding"];
}
