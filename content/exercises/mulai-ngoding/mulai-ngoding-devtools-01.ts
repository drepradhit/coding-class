import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Image request",
    prompt: "Which DevTools panel shows whether a missing image returned 404?",
    hint: "Check the request status.",
    options: [
      { text: "Network", explain: "Each request has a status." },
      { text: "Elements", explain: "This shows the document structure." },
      { text: "Device mode", explain: "This emulates a viewport." },
      {
        text: "It cannot be checked",
        explain: "The browser records requests.",
      },
    ],
  },
  id: "mulai-ngoding-devtools-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Panel untuk request",
  prompt:
    "Gambar di halamanmu tidak muncul. Panel DevTools mana yang paling tepat untuk melihat apakah requestnya gagal (misalnya 404)?",
  options: [
    {
      text: "Network",
      correct: true,
      explain:
        "Betul. Network mencatat setiap request beserta status code-nya.",
    },
    {
      text: "Elements",
      correct: false,
      explain: "Elements menampilkan HTML dan CSS, bukan status request.",
    },
    {
      text: "Device Mode",
      correct: false,
      explain: "Device Mode untuk mengecek tampilan di berbagai layar.",
    },
    {
      text: "Tidak bisa dicek",
      correct: false,
      explain: "Bisa, lewat salah satu panel DevTools.",
    },
  ],
  hint: "Panel ini mencatat lalu lintas antara browser dan server.",
});
