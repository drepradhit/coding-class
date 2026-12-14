import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Stopping a loop",
    prompt: "WHILE n > 0 PRINT n never stops for positive n. What is missing?",
    hint: "The loop condition must eventually change.",
    options: [
      {
        text: "Decrease n inside the loop",
        explain: "This moves n toward zero.",
      },
      { text: "A START label", explain: "A label cannot change n." },
      { text: "A comment", explain: "Comments have no runtime effect." },
      { text: "A semicolon", explain: "Punctuation cannot change the value." },
    ],
  },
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
