import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Budget condition",
    prompt:
      "Choose the operator that keeps buying while uang covers harga, including exact payment.",
    hint: "Test what happens when the two numbers are equal.",
  },
  id: "mulai-ngoding-algoritma-02",
  track: "mulai-ngoding",
  type: "fill-blank",
  title: "Beli selama uangnya cukup",
  prompt:
    "Lengkapi tanda perbandingan supaya perulangan berjalan selama uang masih cukup untuk membeli.",
  code: "while (uang [[0]] harga) {\n  uang = uang - harga;\n}",
  answers: [[">="]],
  hint: "Uang yang sama persis dengan harga juga masih cukup.",
});
