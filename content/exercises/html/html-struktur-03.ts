import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-struktur-03",
  track: "html",
  type: "code-challenge",
  runner: "html",
  title: "Halaman profil pertamamu",
  prompt:
    "Lengkapi dokumen ini: beri bahasa Indonesia pada <html>, lalu isi <body> dengan satu <h1> berisi namamu dan minimal satu paragraf tentang dirimu.",
  starter:
    '<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="UTF-8" />\n    <title>Profil</title>\n  </head>\n  <body>\n    \n  </body>\n</html>',
  tests: [
    {
      name: '<html> memakai lang="id"',
      dom: { selector: "html", attr: { lang: "id" } },
    },
    { name: "Ada tepat satu <h1>", dom: { selector: "h1", count: 1 } },
    { name: "Ada paragraf <p>", dom: { selector: "body p", exists: true } },
  ],
  solution:
    '<!DOCTYPE html>\n<html lang="id">\n  <head>\n    <meta charset="UTF-8" />\n    <title>Profil</title>\n  </head>\n  <body>\n    <h1>Siti Rahma</h1>\n    <p>Aku dari Medan dan suka menggambar.</p>\n  </body>\n</html>',
  hint: "Atribut bahasa ditulis di tag pembuka <html>. Isi yang tampil di layar masuk ke <body>.",
});
