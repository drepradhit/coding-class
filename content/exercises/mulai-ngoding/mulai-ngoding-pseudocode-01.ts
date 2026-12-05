import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-pseudocode-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Infinite loop",
  prompt:
    "Pseudocode ini tidak pernah berhenti: SELAMA angka > 0 LAKUKAN TAMPILKAN angka. Apa yang kurang?",
  options: [
    {
      text: "Langkah yang mengurangi angka di dalam perulangan",
      correct: true,
      explain:
        "Betul. Tanpa angka ← angka - 1, nilai angka tidak pernah berubah.",
    },
    {
      text: "Kata MULAI di awal",
      correct: false,
      explain: "MULAI penting, tapi bukan penyebab perulangan tidak berhenti.",
    },
    {
      text: "Komentar penjelasan",
      correct: false,
      explain: "Komentar tidak memengaruhi jalannya program.",
    },
    {
      text: "Tanda titik koma",
      correct: false,
      explain: "Pseudocode tidak butuh titik koma.",
    },
  ],
  hint: "Apa yang membuat syarat angka > 0 suatu saat salah?",
});
