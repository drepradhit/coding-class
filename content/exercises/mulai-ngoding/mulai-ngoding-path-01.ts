import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Relative paths",
    prompt: "From css/ find gambar/logo.png in the sibling gambar directory.",
    hint: "Move up one level first.",
    options: [
      { text: "../gambar/logo.png", explain: "Two dots lead to the parent." },
      { text: "gambar/logo.png", explain: "This looks under css." },
      { text: "/logo.png", explain: "This starts at the root." },
      { text: "./logo.png", explain: "This stays in css." },
    ],
  },
  id: "mulai-ngoding-path-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Path relatif ke gambar",
  prompt:
    "Kamu berada di folder css dan ingin menunjuk file gambar/logo.png di folder induk. Path relatifnya adalah...",
  options: [
    {
      text: "../gambar/logo.png",
      correct: true,
      explain: "Betul. Naik satu tingkat, lalu masuk ke folder gambar.",
    },
    {
      text: "gambar/logo.png",
      correct: false,
      explain: "Dari folder css, folder gambar tidak ada di dalamnya.",
    },
    {
      text: "/logo.png",
      correct: false,
      explain: "Ini menunjuk ke root, bukan ke folder gambar.",
    },
    {
      text: "./logo.png",
      correct: false,
      explain: "Ini mencari logo.png di folder css.",
    },
  ],
  hint: "Kamu harus naik dulu sebelum masuk folder lain.",
});
