import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Measurable steps",
    prompt: "Which instruction gives a robot a measurable stop condition?",
    hint: "Look for a precise duration.",
    options: [
      {
        text: "Boil noodles for three minutes",
        explain: "A timer can measure this.",
      },
      { text: "Cook until done", explain: "Done needs a definition." },
      { text: "Add enough water", explain: "No amount is specified." },
      { text: "Stir if needed", explain: "The condition is undefined." },
    ],
  },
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
