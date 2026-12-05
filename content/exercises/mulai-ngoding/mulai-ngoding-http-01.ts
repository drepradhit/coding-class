import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-http-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Status 404",
  prompt: "Server menjawab dengan status 404. Artinya...",
  options: [
    {
      text: "Halaman yang diminta tidak ditemukan",
      correct: true,
      explain:
        "Betul. Angka 4xx berarti kesalahan dari sisi client, misalnya alamat salah.",
    },
    {
      text: "Permintaan berhasil",
      correct: false,
      explain: "Berhasil ditandai dengan 200.",
    },
    {
      text: "Server sedang bermasalah",
      correct: false,
      explain: "Masalah server ditandai dengan 5xx.",
    },
    {
      text: "Halaman pindah alamat",
      correct: false,
      explain: "Pindah alamat ditandai dengan 3xx.",
    },
  ],
  hint: "Angka depan 4 berarti kesalahan dari sisi client.",
});
