import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Emmet",
    prompt:
      "With Emmet tab expansion enabled, which key expands ! in an HTML file?",
    hint: "It is also used for indentation.",
  },
  id: "mulai-ngoding-vscode-02",
  track: "mulai-ngoding",
  type: "fill-blank",
  title: "Shortcut Emmet",
  prompt:
    "Lengkapi: di file HTML kosong, ketik tanda seru lalu tekan tombol apa untuk membuat kerangka HTML?",
  code: "Ketik ! lalu tekan [[0]]",
  answers: [["tab"]],
  hint: "Tombolnya biasa dipakai untuk indentasi.",
});
