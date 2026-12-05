import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-belajar-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Jadwal belajar",
  prompt: "Mana jadwal belajar yang paling efektif?",
  options: [
    {
      text: "30 menit setiap hari",
      correct: true,
      explain: "Betul. Pengulangan dengan jeda membuat ingatan lebih kuat.",
    },
    {
      text: "5 jam sekali seminggu",
      correct: false,
      explain: "Belajar padat tapi jarang lebih cepat terlupa.",
    },
    {
      text: "Hanya saat ada tugas",
      correct: false,
      explain: "Kemampuan tumbuh dari latihan rutin.",
    },
    {
      text: "Membaca semua materi dulu, baru latihan di akhir",
      correct: false,
      explain: "Latihan sebaiknya langsung setelah membaca materi.",
    },
  ],
  hint: "Ingat soal streak.",
});
