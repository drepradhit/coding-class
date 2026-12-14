import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Run shortcut",
    prompt: "Which shortcut runs code in the Coding Class editor?",
    hint: "Use the Enter key with a modifier.",
    options: [
      {
        text: "Ctrl + Enter or Cmd + Enter on Mac",
        explain: "The editor binds this to Run.",
      },
      { text: "Ctrl + S", explain: "This usually saves." },
      { text: "F12", explain: "This typically opens developer tools." },
      { text: "Esc then Tab", explain: "This moves focus away." },
    ],
  },
  id: "mulai-ngoding-playground-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Shortcut menjalankan kode",
  prompt: "Shortcut untuk menjalankan kode di editor Coding Class adalah...",
  options: [
    {
      text: "Ctrl + Enter (atau Cmd + Enter di Mac)",
      correct: true,
      explain: "Betul.",
    },
    {
      text: "Ctrl + S",
      correct: false,
      explain: "Itu shortcut menyimpan file di VS Code.",
    },
    {
      text: "F12",
      correct: false,
      explain: "Itu shortcut membuka DevTools.",
    },
    {
      text: "Esc lalu Tab",
      correct: false,
      explain: "Itu cara keluar dari editor dengan keyboard.",
    },
  ],
  hint: "Tombolnya ditulis di samping tombol Jalankan.",
});
