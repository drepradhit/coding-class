import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Reading errors",
    prompt: "What should you do first when an error appears?",
    hint: "Look for the reported location.",
    options: [
      {
        text: "Read the message carefully",
        explain: "It gives clues about the cause.",
      },
      { text: "Delete everything", explain: "This loses useful context." },
      { text: "Change random lines", explain: "You cannot isolate the cause." },
      { text: "Give up", explain: "Errors are feedback during learning." },
    ],
  },
  id: "mulai-ngoding-belajar-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Membaca error",
  prompt:
    "Kode kamu menampilkan pesan error berwarna merah. Langkah pertama yang paling tepat adalah...",
  options: [
    {
      text: "Membaca pesan errornya dengan tenang",
      correct: true,
      explain:
        "Betul. Pesan error memberi tahu apa yang salah dan sering juga di mana.",
    },
    {
      text: "Menghapus semua kode dan mulai dari awal",
      correct: false,
      explain: "Terlalu drastis. Biasanya kesalahannya kecil.",
    },
    {
      text: "Mengubah kode secara acak sampai berhasil",
      correct: false,
      explain: "Cara ini lambat dan bisa menambah kesalahan baru.",
    },
    {
      text: "Berhenti belajar karena merasa tidak berbakat",
      correct: false,
      explain: "Semua programmer bertemu error setiap hari.",
    },
  ],
  hint: "Error itu petunjuk, bukan hukuman.",
});
