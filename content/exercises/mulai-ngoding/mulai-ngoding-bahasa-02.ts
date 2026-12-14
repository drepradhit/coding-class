import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Web learning order",
    prompt:
      "Which order builds structure, adds styling, then adds interaction?",
    hint: "Build the document before styling it.",
    options: [
      {
        text: "HTML, CSS, JavaScript",
        explain: "Each layer uses the previous one.",
      },
      {
        text: "JavaScript, CSS, HTML",
        explain: "This puts behavior before structure.",
      },
      {
        text: "Python, Java, Go",
        explain: "These do not supply the three page layers.",
      },
      {
        text: "All at once",
        explain: "Learning one layer at a time isolates mistakes.",
      },
    ],
  },
  id: "mulai-ngoding-bahasa-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Urutan belajar web",
  prompt:
    "Kalau ingin membuat website, urutan belajar yang disarankan adalah...",
  options: [
    {
      text: "HTML, lalu CSS, lalu JavaScript",
      correct: true,
      explain: "Betul. Struktur dulu, lalu tampilan, lalu interaksi.",
    },
    {
      text: "JavaScript, lalu CSS, lalu HTML",
      correct: false,
      explain:
        "JavaScript butuh HTML untuk dimanipulasi, jadi kurang pas sebagai awal.",
    },
    {
      text: "Python, lalu Java, lalu Go",
      correct: false,
      explain:
        "Bahasa-bahasa itu tidak dipakai untuk tampilan website di browser.",
    },
    {
      text: "Langsung belajar semuanya sekaligus",
      correct: false,
      explain: "Berpindah-pindah di awal justru memperlambat.",
    },
  ],
  hint: "Mulai dari kerangka, lalu dekorasi, lalu listrik.",
});
