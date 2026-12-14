import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Decision",
    prompt: "Which flowchart shape represents a yes or no decision?",
    hint: "Find the shape with branching exits.",
    options: [
      { text: "Diamond", explain: "It splits the flow by condition." },
      { text: "Oval", explain: "This marks start or end." },
      { text: "Rectangle", explain: "This represents processing." },
      { text: "Parallelogram", explain: "This marks input or output." },
    ],
  },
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
