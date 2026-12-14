import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Image path",
    prompt:
      "In the root index.html, supply the image source attribute and the gambar directory.",
    hint: "Use a relative path from the page.",
  },
  id: "mulai-ngoding-path-02",
  track: "mulai-ngoding",
  type: "fill-blank",
  title: "Pasang gambar",
  prompt:
    "Dari index.html di root proyek, lengkapi atribut supaya gambar di folder gambar tampil.",
  code: '<img [[0]]="[[1]]/logo.png" alt="Logo toko" />',
  answers: [["src"], ["gambar", "./gambar"]],
  hint: "Atribut sumber gambar, lalu nama foldernya.",
});
