import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Loopback",
    prompt: "Where does 127.0.0.1 point when Live Server runs locally?",
    hint: "It is the loopback address.",
    options: [
      { text: "Your own computer", explain: "Loopback stays on the device." },
      {
        text: "A Google server",
        explain: "Loopback never leaves your device.",
      },
      {
        text: "Coding Class servers",
        explain: "Your local preview runs on your computer.",
      },
      {
        text: "Your Wi-Fi router",
        explain: "A router has its own network address.",
      },
    ],
  },
  id: "mulai-ngoding-extension-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Alamat 127.0.0.1",
  prompt:
    "Live Server membuka halaman di alamat 127.0.0.1. Alamat itu menunjuk ke...",
  options: [
    {
      text: "Komputermu sendiri",
      correct: true,
      explain: "Betul. Laptopmu sedang berperan sebagai server.",
    },
    {
      text: "Server Google",
      correct: false,
      explain: "127.0.0.1 tidak pernah keluar dari komputermu.",
    },
    {
      text: "Server Coding Class",
      correct: false,
      explain: "Alamat ini khusus untuk komputer lokal.",
    },
    {
      text: "Router Wi-Fi di rumah",
      correct: false,
      explain: "Router punya alamat lain, biasanya 192.168.x.x.",
    },
  ],
  hint: "Alamat ini disebut localhost.",
});
