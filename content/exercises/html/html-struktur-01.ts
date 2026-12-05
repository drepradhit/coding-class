import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-struktur-01",
  track: "html",
  type: "quiz",
  title: "Di mana judul tab muncul?",
  prompt: "Teks di dalam elemen <title> akan tampil di mana?",
  options: [
    {
      text: "Di tab browser dan hasil pencarian",
      correct: true,
      explain:
        "Betul. <title> ada di <head>, jadi tidak tampil di dalam halaman.",
    },
    {
      text: "Sebagai judul besar di atas halaman",
      correct: false,
      explain: "Judul besar di halaman dibuat dengan <h1> di dalam <body>.",
    },
    {
      text: "Di bagian paling bawah halaman",
      correct: false,
      explain: "<title> sama sekali tidak tampil di area halaman.",
    },
    {
      text: "Tidak tampil di mana pun",
      correct: false,
      explain: "Ia tidak tampil di halaman, tapi tetap tampil di tab browser.",
    },
  ],
  hint: "Elemen ini ada di <head>, bagian yang berisi informasi tentang halaman.",
});
