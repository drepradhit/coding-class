import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Two branches",
    prompt: "Translate IF and OTHERWISE into JavaScript keywords.",
    hint: "The second block runs when the condition is false.",
  },
  id: "mulai-ngoding-pseudocode-02",
  track: "mulai-ngoding",
  type: "fill-blank",
  title: "Dari pseudocode ke JavaScript",
  prompt: "Terjemahkan JIKA ... MAKA ... SELAIN ITU ke JavaScript.",
  code: '[[0]] (nilai >= 75) {\n  console.log("Lulus");\n} [[1]] {\n  console.log("Belum lulus");\n}',
  answers: [["if"], ["else"]],
  hint: "Dua kata bahasa Inggris untuk jika dan selain itu.",
});
