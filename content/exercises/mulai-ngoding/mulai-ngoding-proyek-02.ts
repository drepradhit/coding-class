import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Water per serving",
    prompt:
      "Complete airUntuk(porsi) to return milliliters for 400 ml per serving.",
    hint: "Multiply the number of servings by the amount per serving.",
    tests: ["airUntuk(1) = 400", "airUntuk(3) = 1200", "airUntuk(0) = 0"],
  },
  id: "mulai-ngoding-proyek-02",
  track: "mulai-ngoding",
  type: "code-challenge",
  runner: "js",
  title: "Air untuk mie",
  prompt:
    "Setiap porsi mie butuh 400 ml air. Lengkapi function airUntuk(porsi) supaya mengembalikan jumlah air dalam ml.",
  starter: "function airUntuk(porsi) {\n  // tulis kodemu di sini\n}",
  tests: [
    {
      name: "airUntuk(1) = 400",
      call: "airUntuk(1)",
      expect: 400,
    },
    {
      name: "airUntuk(3) = 1200",
      call: "airUntuk(3)",
      expect: 1200,
    },
    {
      name: "airUntuk(0) = 0",
      call: "airUntuk(0)",
      expect: 0,
    },
  ],
  solution: "function airUntuk(porsi) {\n  return porsi * 400;\n}",
  hint: "Kalikan jumlah porsi dengan air per porsi, lalu kembalikan hasilnya dengan return.",
});
