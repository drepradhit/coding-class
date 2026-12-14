import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Repetition",
    prompt: "Which construct models stirring repeatedly until sugar dissolves?",
    hint: "The same action happens several times.",
    options: [
      { text: "Loop", explain: "The condition decides when repetition ends." },
      { text: "Sequence", explain: "This alone runs steps once." },
      { text: "Branch", explain: "A single choice does not repeat." },
      { text: "Comment", explain: "It describes code." },
    ],
  },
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
