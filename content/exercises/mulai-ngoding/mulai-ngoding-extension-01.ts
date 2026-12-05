import { defineExercise } from "@/lib/exercise";

export default defineExercise({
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
