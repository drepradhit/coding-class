import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-server-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Request dan response",
  prompt: "Saat browser meminta halaman ke server, permintaan itu disebut...",
  options: [
    {
      text: "Request",
      correct: true,
      explain: "Betul. Jawaban server disebut response.",
    },
    {
      text: "Response",
      correct: false,
      explain: "Response adalah jawaban dari server.",
    },
    {
      text: "Domain",
      correct: false,
      explain: "Domain adalah nama situs.",
    },
    {
      text: "Database",
      correct: false,
      explain: "Database adalah tempat data disimpan.",
    },
  ],
  hint: "Client meminta, server menjawab.",
});
