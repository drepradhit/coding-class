import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-peran-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Teknologi frontend",
  prompt: "Mana yang termasuk teknologi utama frontend?",
  options: [
    {
      text: "HTML, CSS, dan JavaScript",
      correct: true,
      explain: "Betul. Ketiganya membentuk tampilan dan interaksi di browser.",
    },
    {
      text: "PostgreSQL dan MySQL",
      correct: false,
      explain: "Itu database, bagian dari backend.",
    },
    {
      text: "Data center dan server",
      correct: false,
      explain: "Itu infrastruktur tempat backend berjalan.",
    },
    {
      text: "Laravel dan Node.js saja",
      correct: false,
      explain: "Keduanya umumnya dipakai di backend.",
    },
  ],
  hint: "Frontend adalah yang tampil di layar.",
});
