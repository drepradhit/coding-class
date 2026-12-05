import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-atribut-02",
  track: "html",
  type: "fill-blank",
  title: "Gambar dengan deskripsi",
  prompt: "Lengkapi atribut untuk alamat gambar dan deskripsinya.",
  code: '<img [[0]]="nasi-goreng.jpg" [[1]]="Nasi goreng dengan telur mata sapi" />',
  answers: [["src"], ["alt"]],
  hint: "Satu atribut berisi sumber gambar, satu lagi berisi teks alternatif.",
});
