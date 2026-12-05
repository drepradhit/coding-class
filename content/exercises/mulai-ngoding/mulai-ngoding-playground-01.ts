import { defineExercise } from "@/lib/exercise";

export default defineExercise({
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
