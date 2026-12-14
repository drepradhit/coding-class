import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  en: {
    title: "Name resolution",
    prompt: "What does DNS typically do when a browser needs a host address?",
    hint: "Start with a name and look up a record.",
    options: [
      {
        text: "Resolve a domain to an IP address",
        explain: "Address records supply IP addresses.",
      },
      { text: "Store website files", explain: "Hosting stores files." },
      {
        text: "Encrypt the connection",
        explain: "TLS protects the connection.",
      },
      { text: "Draw the page", explain: "The browser renders it." },
    ],
  },
  id: "mulai-ngoding-dns-01",
  track: "mulai-ngoding",
  type: "quiz",
  title: "Tugas DNS",
  prompt: "Apa tugas utama DNS?",
  options: [
    {
      text: "Menerjemahkan domain menjadi IP address",
      correct: true,
      explain: "Betul. DNS seperti buku telepon internet.",
    },
    {
      text: "Menyimpan file website",
      correct: false,
      explain: "Itu tugas hosting.",
    },
    {
      text: "Mengenkripsi koneksi",
      correct: false,
      explain: "Enkripsi adalah tugas HTTPS.",
    },
    {
      text: "Menggambar halaman di layar",
      correct: false,
      explain: "Itu tugas browser.",
    },
  ],
  hint: "Komputer butuh angka, manusia lebih suka nama.",
});
