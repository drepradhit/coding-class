import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Formatting",
    prompt: "Which extension formats code when configured to run on save?",
    hint: "Look for a formatter.",
    options: [
      { text: "Prettier", explain: "It applies formatting rules." },
      { text: "Live Server", explain: "This serves a local preview." },
      { text: "Error Lens", explain: "This highlights diagnostics." },
      { text: "Auto Rename Tag", explain: "This keeps paired tags in sync." },
    ],
  },
  id: "mulai-ngoding-extension-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Kode otomatis rapi",
  prompt: "Extension mana yang merapikan format kode setiap kali disimpan?",
  options: [
    {
      text: "Prettier",
      correct: true,
      explain: "Betul. Prettier merapikan indentasi, spasi, dan tanda kutip.",
    },
    {
      text: "Live Server",
      correct: false,
      explain: "Live Server me-refresh halaman otomatis.",
    },
    {
      text: "Error Lens",
      correct: false,
      explain: "Error Lens menampilkan pesan error di baris kode.",
    },
    {
      text: "Auto Rename Tag",
      correct: false,
      explain: "Ini mengganti tag penutup HTML otomatis.",
    },
  ],
  hint: "Namanya berarti cantik.",
});
