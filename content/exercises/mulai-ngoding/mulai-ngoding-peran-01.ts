import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-peran-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Siapa yang mengurus database?",
  prompt:
    "Bagian aplikasi yang menyimpan pesanan ke database biasanya dikerjakan oleh...",
  options: [
    {
      text: "Backend developer",
      correct: true,
      explain: "Betul. Backend berjalan di server dan mengurus data.",
    },
    {
      text: "Frontend developer",
      correct: false,
      explain: "Frontend fokus ke tampilan dan interaksi di layar.",
    },
    {
      text: "UI/UX designer",
      correct: false,
      explain: "Designer merancang tampilan, bukan menyimpan data.",
    },
    {
      text: "Pengguna aplikasi",
      correct: false,
      explain: "Pengguna hanya memakai aplikasinya.",
    },
  ],
  hint: "Ingat analogi dapur dan gudang di warung.",
});
