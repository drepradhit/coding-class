import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-flowchart-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Panah ke atas",
  prompt:
    "Di flowchart, panah yang kembali ke langkah sebelumnya menandakan...",
  options: [
    {
      text: "Perulangan",
      correct: true,
      explain: "Betul. Langkah-langkah itu akan diulang.",
    },
    {
      text: "Program selesai",
      correct: false,
      explain: "Selesai ditandai dengan oval.",
    },
    {
      text: "Error",
      correct: false,
      explain: "Flowchart tidak menandai error dengan panah.",
    },
    {
      text: "Input dari pengguna",
      correct: false,
      explain: "Input ditandai jajar genjang.",
    },
  ],
  hint: "Ingat contoh menyeberang jalan.",
});
