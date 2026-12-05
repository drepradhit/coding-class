import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-algoritma-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Bahan dasar algoritma",
  prompt: '"Aduk terus sampai gula larut" adalah contoh...',
  options: [
    {
      text: "Perulangan",
      correct: true,
      explain: "Betul. Langkahnya diulang sampai syarat terpenuhi.",
    },
    {
      text: "Urutan",
      correct: false,
      explain: "Urutan hanya menjalankan langkah satu kali, satu per satu.",
    },
    {
      text: "Kondisi",
      correct: false,
      explain: "Kondisi memilih langkah, bukan mengulangnya.",
    },
    {
      text: "Komentar",
      correct: false,
      explain: "Komentar adalah catatan di kode yang diabaikan komputer.",
    },
  ],
  hint: "Ada kata sampai di kalimatnya.",
});
