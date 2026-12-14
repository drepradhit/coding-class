import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Hosting",
    prompt:
      "DNS returns an address. Which component stores and serves the website files?",
    hint: "Find the component that responds with HTML.",
    options: [
      { text: "Web hosting", explain: "A hosting server provides the files." },
      { text: "DNS resolver", explain: "This looks up records." },
      { text: "Network router", explain: "This forwards packets." },
      { text: "Registered domain", explain: "This is a name." },
    ],
  },
  id: "mulai-ngoding-dns-02",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Hosting",
  prompt:
    "DNS sudah menemukan alamat IP. Komponen mana yang menyimpan dan menyajikan file situs ke browser?",
  options: [
    {
      text: "Layanan hosting",
      correct: true,
      explain: "Betul. Hosting menyediakan server untuk website-mu.",
    },
    {
      text: "Resolver DNS",
      correct: false,
      explain: "Resolver mencari record alamat untuk nama domain.",
    },
    {
      text: "Router",
      correct: false,
      explain: "Router meneruskan paket ke tujuan.",
    },
    {
      text: "Nama domain",
      correct: false,
      explain: "Domain memberi nama pada situs.",
    },
  ],
  hint: "Cari pihak yang mengirim isi HTML setelah alamat ditemukan.",
});
