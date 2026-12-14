import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Command line",
    prompt: "What is a text command interface called?",
    hint: "Think of the line where you type commands.",
    options: [
      { text: "CLI", explain: "It accepts command lines." },
      { text: "GUI", explain: "It uses graphical controls." },
      { text: "DNS", explain: "It resolves names." },
      { text: "HTTP", explain: "It carries web messages." },
    ],
  },
  id: "mulai-ngoding-terminal-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "CLI atau GUI",
  prompt: "Mengatur komputer dengan mengetik perintah teks disebut...",
  options: [
    {
      text: "CLI (command line interface)",
      correct: true,
      explain: "Betul. Terminal adalah tempat memakai CLI.",
    },
    {
      text: "GUI (graphical user interface)",
      correct: false,
      explain: "GUI memakai ikon dan klik.",
    },
    {
      text: "DNS",
      correct: false,
      explain: "DNS menerjemahkan domain.",
    },
    {
      text: "HTTP",
      correct: false,
      explain: "HTTP adalah protokol web.",
    },
  ],
  hint: "Huruf C berarti command.",
});
