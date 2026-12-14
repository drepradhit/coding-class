import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Home directory",
    prompt: "What does ~ usually represent in a Unix shell prompt?",
    hint: "It is specific to the signed-in user.",
    options: [
      {
        text: "Your home directory",
        explain: "It abbreviates your personal folder.",
      },
      { text: "Filesystem root", explain: "Root is a slash." },
      { text: "A folder being deleted", explain: "The prompt shows location." },
      { text: "A terminal error", explain: "This is path shorthand." },
    ],
  },
  id: "mulai-ngoding-terminal-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Arti tanda ~",
  prompt: "Di prompt terminal, tanda ~ berarti...",
  options: [
    {
      text: "Folder home milik pengguna",
      correct: true,
      explain: "Betul. Misalnya /home/budi atau /Users/budi.",
    },
    {
      text: "Folder root sistem",
      correct: false,
      explain: "Root ditulis /.",
    },
    {
      text: "Folder yang sedang dihapus",
      correct: false,
      explain: "~ tidak ada hubungannya dengan menghapus.",
    },
    {
      text: "Error di terminal",
      correct: false,
      explain: "~ hanyalah singkatan lokasi folder.",
    },
  ],
  hint: "Singkatan folder pribadimu.",
});
