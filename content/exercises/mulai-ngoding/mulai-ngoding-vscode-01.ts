import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-vscode-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Halaman utama",
  prompt: "Nama file apa yang dianggap halaman utama sebuah folder website?",
  options: [
    {
      text: "index.html",
      correct: true,
      explain: "Betul. Browser dan server membuka index.html secara otomatis.",
    },
    {
      text: "utama.html",
      correct: false,
      explain: "Nama ini tidak punya arti khusus.",
    },
    {
      text: "home.css",
      correct: false,
      explain: "File CSS bukan halaman.",
    },
    {
      text: "start.js",
      correct: false,
      explain: "File JavaScript bukan halaman.",
    },
  ],
  hint: "Namanya juga dipakai di contoh materi.",
});
