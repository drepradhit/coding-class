import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Client messages",
    prompt: "What is the message a browser sends to ask for a page?",
    hint: "Follow the arrow from client to server.",
    options: [
      { text: "Request", explain: "The client asks for a resource." },
      { text: "Response", explain: "The server sends this back." },
      { text: "Domain", explain: "A domain names a host." },
      { text: "Database", explain: "This stores data." },
    ],
  },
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
