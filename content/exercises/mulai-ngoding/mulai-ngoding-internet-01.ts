import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "The web",
    prompt: "How are the web and internet related?",
    hint: "Email also uses the internet.",
    options: [
      {
        text: "The web runs on the internet",
        explain: "Web traffic shares the network with other services.",
      },
      { text: "They are identical", explain: "Email also uses the network." },
      {
        text: "The web contains the internet",
        explain: "The network carries web traffic.",
      },
      {
        text: "The browser is the internet",
        explain: "A browser is a client application.",
      },
    ],
  },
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
