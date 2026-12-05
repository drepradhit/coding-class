import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-pengenalan-01",
  track: "html",
  type: "quiz",
  title: "Tugas HTML",
  prompt: "Apa tugas utama HTML di sebuah halaman web?",
  options: [
    {
      text: "Menyusun struktur dan makna isi halaman",
      correct: true,
      explain:
        "Betul. HTML memberi tahu browser bagian mana yang judul, paragraf, gambar, dan seterusnya.",
    },
    {
      text: "Mengatur warna dan tata letak",
      correct: false,
      explain: "Itu tugas CSS. HTML hanya menyusun struktur isinya.",
    },
    {
      text: "Membuat tombol bisa diklik dan merespons",
      correct: false,
      explain: "Perilaku interaktif diatur oleh JavaScript.",
    },
    {
      text: "Menyimpan data pengguna di server",
      correct: false,
      explain:
        "Penyimpanan data di server dikerjakan bahasa backend dan database, bukan HTML.",
    },
  ],
  hint: "Ingat analogi rumah: HTML itu bagian yang mana?",
});
