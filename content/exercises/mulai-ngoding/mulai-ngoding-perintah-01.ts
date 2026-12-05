import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-perintah-01",
  track: "mulai-ngoding",
  type: "fill-blank",
  title: "Buat folder lalu masuk",
  prompt:
    "Lengkapi perintah untuk membuat folder proyek lalu masuk ke dalamnya.",
  code: "[[0]] toko-kue\n[[1]] toko-kue",
  answers: [["mkdir"], ["cd"]],
  hint: "Perintah pertama singkatan make directory, yang kedua change directory.",
});
