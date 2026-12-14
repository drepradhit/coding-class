import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "URL parts",
    prompt:
      "Complete the protocol and the name of the host part in https://tokobudi.id/produk.",
    hint: "The scheme comes before the slashes.",
  },
  id: "mulai-ngoding-internet-02",
  track: "mulai-ngoding",
  type: "fill-blank",
  title: "Bagian URL",
  prompt: "Lengkapi nama bagian-bagian URL https://tokobudi.id/produk.",
  code: '[[0]]://tokobudi.id/produk\n// "https" adalah protokol, "tokobudi.id" adalah [[1]], "/produk" adalah path',
  answers: [["https"], ["domain"]],
  hint: "Huruf s di protokol berarti koneksinya terenkripsi.",
});
