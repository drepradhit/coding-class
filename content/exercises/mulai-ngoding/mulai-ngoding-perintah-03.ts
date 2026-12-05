import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-perintah-03",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Hati-hati dengan rm",
  prompt: "Apa yang terjadi dengan file yang dihapus memakai rm?",
  options: [
    {
      text: "Langsung hilang, tidak masuk Recycle Bin atau Trash",
      correct: true,
      explain: "Betul. Karena itu selalu cek nama file sebelum menekan Enter.",
    },
    {
      text: "Masuk ke Recycle Bin",
      correct: false,
      explain: "rm tidak memakai Recycle Bin.",
    },
    {
      text: "Dipindah ke folder home",
      correct: false,
      explain: "rm menghapus, bukan memindahkan.",
    },
    {
      text: "Disembunyikan dan bisa dilihat dengan ls -a",
      correct: false,
      explain: "ls -a menampilkan file tersembunyi, bukan file yang dihapus.",
    },
  ],
  hint: "Lihat kotak peringatan di materi.",
});
