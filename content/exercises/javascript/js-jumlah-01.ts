import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "js-jumlah-01",
  track: "javascript",
  type: "code-challenge",
  runner: "js",
  title: "Total belanjaan",
  prompt:
    "Lengkapi function jumlah(arr) supaya mengembalikan total semua angka di dalam array. Contoh: jumlah([5000, 12000]) menghasilkan 17000.",
  starter: "function jumlah(arr) {\n  // tulis kodemu di sini\n}",
  tests: [
    {
      name: "jumlah([5000, 12000]) = 17000",
      call: "jumlah([5000, 12000])",
      expect: 17000,
    },
    { name: "jumlah([1, 2, 3]) = 6", call: "jumlah([1, 2, 3])", expect: 6 },
    { name: "array kosong = 0", call: "jumlah([])", expect: 0 },
  ],
  solution:
    "function jumlah(arr) {\n  return arr.reduce((total, n) => total + n, 0);\n}",
  hint: "Mulai dari total 0, lalu tambahkan setiap angka. Bisa pakai for...of atau reduce.",
  en: {
    title: "Shopping total",
    prompt: "Complete the function jumlah(arr) so it returns the total of every number in the array. Example: jumlah([5000, 12000]) gives 17000.",
    hint: "Start from a total of 0, then add each number. You can use for...of or reduce.",
    tests: ["jumlah([5000, 12000]) = 17000", "jumlah([1, 2, 3]) = 6", "empty array = 0"],
  },
});
