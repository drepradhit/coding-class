import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Loading resources",
    prompt:
      "A fresh page loads separate CSS, JavaScript and image files without caching. How many requests are typical?",
    hint: "Count separately fetched resources.",
    options: [
      {
        text: "Several, one per resource",
        explain: "Each separate file needs its own request.",
      },
      {
        text: "Always one",
        explain: "One connection can carry many requests.",
      },
      { text: "None", explain: "The cache is empty." },
      { text: "One per day", explain: "Requests depend on resources." },
    ],
  },
  id: "mulai-ngoding-server-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Satu halaman, berapa request?",
  prompt:
    "Saat membuka satu halaman web yang punya CSS, JavaScript, dan gambar, berapa request yang biasanya dikirim browser?",
  options: [
    {
      text: "Banyak, satu untuk setiap file",
      correct: true,
      explain: "Betul. HTML diminta dulu, lalu setiap file yang dibutuhkannya.",
    },
    {
      text: "Selalu tepat satu",
      correct: false,
      explain:
        "Setiap file CSS, JS, dan gambar diminta dengan request terpisah.",
    },
    {
      text: "Tidak ada, halaman sudah ada di komputer",
      correct: false,
      explain: "Halaman diambil dari server lewat request.",
    },
    {
      text: "Hanya satu per hari",
      correct: false,
      explain: "Request dikirim setiap kali halaman dibutuhkan.",
    },
  ],
  hint: "Lihat lagi bagian satu halaman, banyak request.",
});
