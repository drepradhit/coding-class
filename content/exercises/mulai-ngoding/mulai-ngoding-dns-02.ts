import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-dns-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Hosting",
  prompt: "Kalau domain adalah alamat rumah, hosting adalah...",
  options: [
    {
      text: "Rumahnya, tempat website disimpan dan dijalankan",
      correct: true,
      explain: "Betul. Hosting menyediakan server untuk website-mu.",
    },
    {
      text: "Buku telepon untuk mencari alamat",
      correct: false,
      explain: "Itu analogi untuk DNS.",
    },
    {
      text: "Kurir yang mengantar paket",
      correct: false,
      explain: "Pengiriman data diatur oleh protokol seperti HTTP.",
    },
    {
      text: "Nama pemilik rumah",
      correct: false,
      explain: "Hosting adalah tempatnya, bukan namanya.",
    },
  ],
  hint: "Website butuh tempat tinggal yang menyala 24 jam.",
});
