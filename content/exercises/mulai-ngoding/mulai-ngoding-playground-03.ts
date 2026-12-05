import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-playground-03",
  track: "mulai-ngoding",
  type: "code-challenge",
  runner: "html",
  title: "Kartu nama pertamamu",
  prompt:
    "Buat kartu nama: satu heading <h2> berisi namamu, lalu dua paragraf <p> berisi kota dan hobimu.",
  starter: "<!-- Tulis kartu namamu di sini -->\n",
  tests: [
    {
      name: "Ada satu <h2>",
      dom: {
        selector: "h2",
        count: 1,
      },
    },
    {
      name: "Ada dua paragraf <p>",
      dom: {
        selector: "p",
        count: 2,
      },
    },
    {
      name: "Heading tidak kosong",
      dom: {
        selector: "h2:empty",
        exists: false,
      },
    },
  ],
  solution:
    "<h2>Siti Aminah</h2>\n<p>Kota: Makassar</p>\n<p>Hobi: membaca komik</p>",
  hint: "Lihat contoh Kartu Nama di materi ini. Satu heading, dua paragraf.",
});
