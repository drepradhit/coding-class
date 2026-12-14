import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Passing grade",
    prompt:
      'Complete cekLulus(nilai). Return "Lulus" at 75 or above and "Belum lulus" below 75.',
    hint: "Test the boundary at 75.",
    tests: [
      'cekLulus(90) = "Lulus"',
      'cekLulus(75) = "Lulus"',
      'cekLulus(60) = "Belum lulus"',
    ],
  },
  id: "mulai-ngoding-pseudocode-03",
  track: "mulai-ngoding",
  type: "code-challenge",
  runner: "js",
  title: "Cek kelulusan",
  prompt:
    'Lengkapi function cekLulus(nilai) supaya mengembalikan "Lulus" kalau nilai 75 atau lebih, dan "Belum lulus" kalau kurang dari 75.',
  starter:
    'function cekLulus(nilai) {\n  // JIKA nilai >= 75 MAKA kembalikan "Lulus"\n  // SELAIN ITU kembalikan "Belum lulus"\n}',
  tests: [
    {
      name: 'cekLulus(90) = "Lulus"',
      call: "cekLulus(90)",
      expect: "Lulus",
    },
    {
      name: 'cekLulus(75) = "Lulus"',
      call: "cekLulus(75)",
      expect: "Lulus",
    },
    {
      name: 'cekLulus(60) = "Belum lulus"',
      call: "cekLulus(60)",
      expect: "Belum lulus",
    },
  ],
  solution:
    'function cekLulus(nilai) {\n  if (nilai >= 75) {\n    return "Lulus";\n  } else {\n    return "Belum lulus";\n  }\n}',
  hint: "Pakai if dan else seperti contoh di materi. Kata return mengembalikan hasilnya.",
});
