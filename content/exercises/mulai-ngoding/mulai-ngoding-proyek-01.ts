import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-proyek-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Langkah yang bisa dicek",
  prompt: "Langkah mana yang paling jelas untuk sebuah robot?",
  options: [
    {
      text: "Rebus mie selama 3 menit",
      correct: true,
      explain: "Betul. Waktunya jelas dan bisa dicek.",
    },
    {
      text: "Masak sampai matang",
      correct: false,
      explain: "Robot tidak tahu tanda matang.",
    },
    {
      text: "Tambahkan air secukupnya",
      correct: false,
      explain: "Secukupnya itu berapa? Robot butuh angka.",
    },
    {
      text: "Aduk kalau perlu",
      correct: false,
      explain: "Kapan perlu? Kondisinya tidak jelas.",
    },
  ],
  hint: "Pilih langkah yang tidak butuh tebakan.",
});
