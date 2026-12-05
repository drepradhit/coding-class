import { defineExercise } from "@/lib/exercise";

export default defineExercise({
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
