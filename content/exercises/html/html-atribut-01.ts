import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-atribut-01",
  track: "html",
  type: "quiz",
  title: "Tempat menulis atribut",
  prompt: "Di bagian mana atribut seperti href ditulis?",
  options: [
    {
      text: "Di dalam tag pembuka",
      correct: true,
      explain: 'Betul, contohnya <a href="...">.',
    },
    {
      text: "Di dalam tag penutup",
      correct: false,
      explain: "Tag penutup tidak pernah berisi atribut.",
    },
    {
      text: "Di antara tag pembuka dan penutup",
      correct: false,
      explain: "Bagian itu adalah isi elemen, bukan tempat atribut.",
    },
    {
      text: "Di file terpisah",
      correct: false,
      explain: "Atribut selalu menempel langsung di elemennya.",
    },
  ],
  hint: "Lihat lagi contoh link ke Wikipedia di materi ini.",
});
