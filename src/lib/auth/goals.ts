import type { TrackSlug } from "@/lib/tracks";

export const goals = [
  ["frontend", "Frontend Developer", "react"],
  ["backend", "Backend Developer", "node"],
  ["fullstack", "Fullstack Developer", "javascript"],
  ["cyber", "Cyber Security", "cyber"],
  ["mobile", "Mobile Developer", "kotlin"],
  ["data-analyst", "Data Analyst", "sql"],
  ["uiux", "UI/UX Designer", "uiux"],
  ["kampus", "Competitive Programming", "cpp"],
  ["explore", "Masih eksplorasi", "mulai-ngoding"],
] as const satisfies readonly (readonly [string, string, TrackSlug])[];
export const goalLink = (goal: string) =>
  goal === "cyber"
    ? "/belajar/cyber"
    : goal === "explore"
      ? "/belajar"
      : "/roadmap/" + goal;
