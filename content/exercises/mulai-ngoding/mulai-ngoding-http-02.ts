import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Registration forms",
    prompt: "Which HTTP method typically submits a new registration?",
    hint: "Consider sending data for processing.",
    options: [
      { text: "POST", explain: "The form data goes in the body." },
      { text: "GET", explain: "This normally retrieves data." },
      { text: "DELETE", explain: "This requests removal." },
      { text: "404", explain: "That is a response status." },
    ],
  },
  id: "mulai-ngoding-http-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Method untuk mengirim form",
  prompt:
    "Saat mengirim form pendaftaran akun baru, method HTTP yang biasa dipakai adalah...",
  options: [
    {
      text: "POST",
      correct: true,
      explain: "Betul. POST dipakai untuk mengirim data baru ke server.",
    },
    {
      text: "GET",
      correct: false,
      explain: "GET dipakai untuk mengambil data.",
    },
    {
      text: "DELETE",
      correct: false,
      explain: "DELETE dipakai untuk menghapus data.",
    },
    {
      text: "404",
      correct: false,
      explain: "404 adalah status code, bukan method.",
    },
  ],
  hint: "Data baru dikirim ke server, bukan diambil.",
});
