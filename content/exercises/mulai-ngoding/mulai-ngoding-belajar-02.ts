import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Practice schedule",
    prompt: "Which routine gives you the most frequent hands-on practice?",
    hint: "Compare practice days per week.",
    options: [
      {
        text: "30 minutes daily",
        explain: "Each day gives you another chance to recall.",
      },
      { text: "Five hours once a week", explain: "That leaves a long gap." },
      { text: "Only when assigned", explain: "Practice becomes irregular." },
      { text: "Read everything before coding", explain: "You delay feedback." },
    ],
  },
  id: "mulai-ngoding-belajar-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Jadwal belajar",
  prompt:
    "Jadwal mana yang memberi kesempatan paling sering untuk mengulang latihan dalam seminggu?",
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
