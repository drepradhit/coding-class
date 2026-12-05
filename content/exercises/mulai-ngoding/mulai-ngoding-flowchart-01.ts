import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-flowchart-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Bentuk keputusan",
  prompt: "Di flowchart, bentuk apa yang dipakai untuk keputusan ya/tidak?",
  options: [
    {
      text: "Belah ketupat",
      correct: true,
      explain: "Betul. Belah ketupat punya dua cabang keluar: ya dan tidak.",
    },
    {
      text: "Oval",
      correct: false,
      explain: "Oval untuk mulai dan selesai.",
    },
    {
      text: "Persegi panjang",
      correct: false,
      explain: "Persegi panjang untuk proses.",
    },
    {
      text: "Jajar genjang",
      correct: false,
      explain: "Jajar genjang untuk input dan output.",
    },
  ],
  hint: "Bentuknya punya sudut di atas dan bawah.",
});
