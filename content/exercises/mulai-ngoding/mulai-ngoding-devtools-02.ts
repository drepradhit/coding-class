import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Temporary edits",
    prompt:
      "What happens after refreshing an ordinary page after a temporary edit in Elements?",
    hint: "Consider where the change was made.",
    options: [
      {
        text: "The original text returns",
        explain: "Reloading rebuilds the DOM.",
      },
      { text: "The server stores it", explain: "No update was sent." },
      {
        text: "VS Code stores it",
        explain: "DevTools did not edit the source file.",
      },
      {
        text: "The page breaks permanently",
        explain: "The change was temporary.",
      },
    ],
  },
  id: "mulai-ngoding-devtools-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Perubahan di DevTools",
  prompt:
    "Kamu mengubah teks judul lewat panel Elements, lalu me-refresh halaman. Apa yang terjadi?",
  options: [
    {
      text: "Perubahannya hilang, halaman kembali seperti semula",
      correct: true,
      explain:
        "Betul. DevTools hanya mengubah tampilan sementara di browsermu.",
    },
    {
      text: "Perubahannya tersimpan ke server",
      correct: false,
      explain: "DevTools tidak mengubah file di server.",
    },
    {
      text: "Perubahannya tersimpan ke file di VS Code",
      correct: false,
      explain: "File proyekmu tidak tersentuh.",
    },
    {
      text: "Halamannya rusak permanen",
      correct: false,
      explain: "Tidak ada yang rusak. Refresh mengembalikan halaman asli.",
    },
  ],
  hint: "Ingat: DevTools aman untuk bereksperimen.",
});
