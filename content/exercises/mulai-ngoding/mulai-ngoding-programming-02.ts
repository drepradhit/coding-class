import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Console output",
    prompt: "Complete the method name to display the greeting in the console.",
    hint: "Choose the ordinary message channel.",
  },
  id: "mulai-ngoding-programming-02",
  track: "mulai-ngoding",
  type: "fill-blank",
  title: "Tampilkan pesan",
  prompt: "Lengkapi kode supaya kalimat tampil di console.",
  code: 'console.[[0]]("Halo, dunia!");',
  answers: [["log"]],
  hint: "Perintahnya sama seperti contoh di materi: console dulu, lalu satu kata pendek.",
});
