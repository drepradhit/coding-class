import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Parent directory",
    prompt: "Which command moves to the parent directory?",
    hint: "Two dots represent the parent.",
    options: [
      { text: "cd ..", explain: "This changes the working directory." },
      { text: "cd ~", explain: "This goes home." },
      { text: "ls ..", explain: "This only lists the parent." },
      { text: "rm ..", explain: "Removal is unrelated to navigation." },
    ],
  },
  id: "mulai-ngoding-perintah-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Naik satu folder",
  prompt: "Perintah untuk naik ke folder induk adalah...",
  options: [
    {
      text: "cd ..",
      correct: true,
      explain: "Betul. Dua titik berarti folder induk.",
    },
    {
      text: "cd ~",
      correct: false,
      explain: "Ini kembali ke folder home.",
    },
    {
      text: "ls ..",
      correct: false,
      explain: "Ini hanya menampilkan isi folder induk, tidak pindah.",
    },
    {
      text: "rm ..",
      correct: false,
      explain: "Jangan! rm untuk menghapus.",
    },
  ],
  hint: "Dua titik punya arti khusus.",
});
