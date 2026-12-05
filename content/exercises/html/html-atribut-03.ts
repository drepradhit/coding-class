import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-atribut-03",
  track: "html",
  type: "code-challenge",
  runner: "html",
  title: "Link yang terbuka di tab baru",
  prompt:
    "Buat satu link bertuliskan Wikipedia yang menuju https://id.wikipedia.org dan terbuka di tab baru.",
  starter: "<!-- Tulis link-mu di sini -->\n",
  tests: [
    { name: "Ada elemen <a>", dom: { selector: "a", exists: true } },
    {
      name: "href menuju Wikipedia",
      dom: { selector: "a", attr: { href: "https://id.wikipedia.org" } },
    },
    {
      name: "Terbuka di tab baru",
      dom: { selector: "a", attr: { target: "_blank" } },
    },
    { name: "Teks link: Wikipedia", dom: { selector: "a", text: "Wikipedia" } },
  ],
  solution: '<a href="https://id.wikipedia.org" target="_blank">Wikipedia</a>',
  hint: "Kamu butuh dua atribut: satu untuk alamat tujuan, satu untuk membuka tab baru.",
});
