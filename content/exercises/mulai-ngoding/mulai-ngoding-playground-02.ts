import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-playground-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Link Bagikan",
  prompt:
    "Apa yang terjadi saat seseorang membuka link Bagikan dari Playground?",
  options: [
    {
      text: "Kodenya muncul, tapi baru dijalankan setelah menekan Jalankan",
      correct: true,
      explain: "Betul. Ini demi keamanan penerima.",
    },
    {
      text: "Kodenya langsung dijalankan otomatis",
      correct: false,
      explain: "Kode di link tidak dijalankan otomatis.",
    },
    {
      text: "Kodenya terkirim ke email penerima",
      correct: false,
      explain: "Kode tersimpan di dalam link itu sendiri.",
    },
    {
      text: "Penerima harus login dulu",
      correct: false,
      explain: "Tidak perlu login untuk membuka Playground.",
    },
  ],
  hint: "Bagian tentang keamanan link Bagikan.",
});
