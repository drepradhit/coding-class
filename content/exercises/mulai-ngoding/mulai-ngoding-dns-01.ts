import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-dns-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Tugas DNS",
  prompt: "Apa tugas utama DNS?",
  options: [
    {
      text: "Menerjemahkan domain menjadi IP address",
      correct: true,
      explain: "Betul. DNS seperti buku telepon internet.",
    },
    {
      text: "Menyimpan file website",
      correct: false,
      explain: "Itu tugas hosting.",
    },
    {
      text: "Mengenkripsi koneksi",
      correct: false,
      explain: "Enkripsi adalah tugas HTTPS.",
    },
    {
      text: "Menggambar halaman di layar",
      correct: false,
      explain: "Itu tugas browser.",
    },
  ],
  hint: "Komputer butuh angka, manusia lebih suka nama.",
});
