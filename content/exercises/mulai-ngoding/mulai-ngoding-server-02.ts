import { defineExercise } from "@/lib/exercise";

export default defineExercise({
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
