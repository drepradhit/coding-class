import { defineExercise } from "@/lib/exercise";

export default defineExercise({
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
