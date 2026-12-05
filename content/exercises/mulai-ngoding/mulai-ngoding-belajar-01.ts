import { defineExercise } from "@/lib/exercise";

export default defineExercise({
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
