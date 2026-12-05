// Dummy dashboard data for M2. Replaced by the progress store + content in M5.
import type { TrackSlug } from "@/lib/tracks";

export type Mention = { text: string; href: string };
export type Preview =
  | { kind: "code"; code: string }
  | { kind: "result"; html: "heading" | "list" | "button" }
  | { kind: "logo" };

export type FeedLesson = {
  track: TrackSlug;
  module: string;
  title: string;
  href: string;
  lastOpened: string;
  intro: string;
  mentions: Mention[];
  previews: Preview[];
  duration: number;
  exercises: number;
  progress: number;
};

export const mockProfile = { name: "Budi Santoso", level: 4, xp: 1240, levelProgress: 0.62 };

export const mockFeed: FeedLesson[] = [
  {
    track: "html",
    module: "Teks & Format",
    title: "Heading & Paragraf",
    href: "/belajar/html",
    lastOpened: "Terakhir dibuka 2 jam lalu",
    intro: "Kamu lagi belajar bikin judul dan paragraf pakai",
    mentions: [
      { text: "heading", href: "/belajar/html" },
      { text: "paragraf", href: "/belajar/html" },
    ],
    previews: [
      { kind: "code", code: "<h1>Halo!</h1>\n<p>Aku Budi.</p>" },
      { kind: "result", html: "heading" },
      { kind: "logo" },
    ],
    duration: 8,
    exercises: 3,
    progress: 60,
  },
  {
    track: "css",
    module: "Flexbox",
    title: "justify-content",
    href: "/belajar/css",
    lastOpened: "Terakhir dibuka kemarin",
    intro: "Lanjutkan materi tentang",
    mentions: [
      { text: "flexbox", href: "/belajar/css" },
      { text: "gap", href: "/belajar/css" },
    ],
    previews: [
      { kind: "code", code: ".menu {\n  display: flex;\n  gap: 12px;\n}" },
      { kind: "result", html: "button" },
      { kind: "logo" },
    ],
    duration: 10,
    exercises: 4,
    progress: 25,
  },
  {
    track: "javascript",
    module: "Array",
    title: "map, filter, reduce",
    href: "/belajar/javascript",
    lastOpened: "Terakhir dibuka 3 hari lalu",
    intro: "Kamu sudah sampai di",
    mentions: [
      { text: "map", href: "/belajar/javascript" },
      { text: "filter", href: "/belajar/javascript" },
    ],
    previews: [
      { kind: "code", code: "const harga = [5000, 12000];\nharga.map((h) => h * 2);" },
      { kind: "result", html: "list" },
      { kind: "logo" },
    ],
    duration: 12,
    exercises: 5,
    progress: 40,
  },
];

export const mockRecommendations: { track: TrackSlug; title: string; href: string }[] = [
  { track: "mulai-ngoding", title: "Cara Kerja Web", href: "/belajar/mulai-ngoding" },
  { track: "css", title: "Box Model dari Nol", href: "/belajar/css" },
  { track: "javascript", title: "Variabel & Tipe Data", href: "/belajar/javascript" },
];

export const mockPendingExercises = 3;
