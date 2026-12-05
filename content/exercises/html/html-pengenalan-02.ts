import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-pengenalan-02",
  track: "html",
  type: "fill-blank",
  title: "Lengkapi judul paling besar",
  prompt: "Isi bagian kosong supaya teks menjadi heading paling besar.",
  code: "<[[0]]>Warung Bu Siti</[[1]]>",
  answers: [["h1"], ["h1"]],
  hint: "Heading paling besar memakai angka paling kecil, dan tag penutupnya harus sama dengan tag pembuka.",
});
