import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-programming-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Apa itu program?",
  prompt: "Manakah penjelasan yang paling tepat tentang program?",
  options: [
    {
      text: "Kumpulan instruksi yang dijalankan komputer",
      correct: true,
      explain:
        "Betul. Programming adalah menulis instruksi, dan kumpulannya disebut program.",
    },
    {
      text: "Perangkat keras di dalam komputer",
      correct: false,
      explain: "Itu hardware. Program adalah instruksi, bukan benda fisik.",
    },
    {
      text: "Aplikasi yang harus dibeli di toko",
      correct: false,
      explain: "Program tidak harus dibeli. Kamu bisa membuatnya sendiri.",
    },
    {
      text: "Rumus matematika yang rumit",
      correct: false,
      explain:
        "Program bisa berisi perhitungan, tapi intinya adalah urutan instruksi.",
    },
  ],
  hint: "Ingat analogi menitip pesan beli gorengan.",
});
