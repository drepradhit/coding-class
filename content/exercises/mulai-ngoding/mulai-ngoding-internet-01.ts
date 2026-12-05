import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-internet-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Internet dan web",
  prompt: "Pernyataan mana yang benar?",
  options: [
    {
      text: "Web adalah salah satu layanan yang berjalan di atas internet",
      correct: true,
      explain:
        "Betul. Email dan video call juga memakai internet, tapi bukan web.",
    },
    {
      text: "Internet dan web adalah hal yang sama",
      correct: false,
      explain: "Internet adalah jaringannya, web adalah salah satu layanannya.",
    },
    {
      text: "Web lebih luas daripada internet",
      correct: false,
      explain: "Kebalikannya. Internet yang lebih luas.",
    },
    {
      text: "Browser adalah bagian dari internet",
      correct: false,
      explain: "Browser adalah aplikasi untuk membuka halaman web.",
    },
  ],
  hint: "Ingat analogi jalan tol dan kendaraan.",
});
