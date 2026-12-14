import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Markup",
    prompt:
      "Which language describes page structure rather than programming instructions?",
    hint: "Look for markup tags.",
    options: [
      { text: "HTML", explain: "Tags mark up content." },
      { text: "JavaScript", explain: "It runs instructions in the browser." },
      { text: "Python", explain: "It supports functions and loops." },
      { text: "Go", explain: "It compiles programs." },
    ],
  },
  id: "mulai-ngoding-bahasa-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Bukan bahasa pemrograman",
  prompt: "Mana yang bukan bahasa pemrograman?",
  options: [
    {
      text: "HTML",
      correct: true,
      explain: "Betul. HTML adalah bahasa markup untuk struktur halaman.",
    },
    {
      text: "JavaScript",
      correct: false,
      explain: "JavaScript adalah bahasa pemrograman.",
    },
    {
      text: "Python",
      correct: false,
      explain: "Python adalah bahasa pemrograman.",
    },
    {
      text: "Go",
      correct: false,
      explain: "Go adalah bahasa pemrograman.",
    },
  ],
  hint: "Salah satunya hanya menyusun struktur halaman, tidak punya logika.",
});
