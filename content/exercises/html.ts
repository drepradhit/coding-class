import { arrange, blank, challenge, quiz } from "@/lib/exercise-pack";

// html course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  // 01 Pengenalan
  quiz("html-pengenalan-01", 0, {
    title: "Tugas HTML",
    prompt: "Apa tugas utama HTML di sebuah halaman web?",
    hint: "Ingat analogi rumah: HTML itu bagian yang mana?",
    options: [
      ["Menyusun struktur dan makna isi halaman", "Betul. HTML memberi tahu browser bagian mana yang judul, paragraf, gambar, dan seterusnya."],
      ["Mengatur warna dan tata letak", "Itu tugas CSS. HTML hanya menyusun struktur isinya."],
      ["Membuat tombol bisa diklik dan merespons", "Perilaku interaktif diatur oleh JavaScript."],
      ["Menyimpan data pengguna di server", "Penyimpanan data di server dikerjakan bahasa backend dan database, bukan HTML."],
    ],
  }, {
    title: "HTML's job",
    prompt: "What is HTML's main job on a web page?",
    hint: "Remember the house analogy: which part is HTML?",
    options: [
      ["Structuring the content and its meaning", "Right. HTML tells the browser which part is a heading, a paragraph, an image, and so on."],
      ["Setting colors and layout", "That's CSS. HTML only structures the content."],
      ["Making buttons clickable and responsive", "Interactive behavior is JavaScript's job."],
      ["Storing user data on a server", "Server-side storage is done by backend languages and databases, not HTML."],
    ],
  }),
  blank("html-pengenalan-02", "<[[0]]>Warung Bu Siti</[[1]]>", [["h1"], ["h1"]], {
    title: "Lengkapi judul paling besar",
    prompt: "Isi bagian kosong supaya teks menjadi heading paling besar.",
    hint: "Heading paling besar memakai angka paling kecil, dan tag penutupnya harus sama dengan tag pembuka.",
    explain: "`h1` adalah judul tingkat satu, yang paling besar. Tag penutup memakai nama yang sama, ditambah `/`.",
  }, {
    title: "Complete the biggest heading",
    prompt: "Fill in the blanks so the text becomes the biggest heading.",
    hint: "The biggest heading uses the smallest number, and the closing tag must match the opening one.",
    explain: "`h1` is the level-one heading, the biggest. The closing tag uses the same name plus `/`.",
  }),
  quiz("html-pengenalan-03", 2, {
    title: "Garis miring yang hilang",
    prompt: "Kamu menulis `<h1>Menu Hari Ini<h1>` lalu di bawahnya `<p>Nasi uduk</p>`. Apa yang kemungkinan besar kamu lihat?",
    hint: "Tag kedua tidak punya `/`, jadi browser menganggapnya pembuka baru.",
    options: [
      ["Semuanya tampil normal", "Browser memang memaafkan banyak kesalahan, tapi yang ini mengubah tampilan."],
      ["Halaman kosong dan muncul pesan error", "HTML tidak pernah menampilkan pesan error di halaman."],
      ["Teks setelahnya ikut tampil sebagai judul besar", "Betul. Tanpa `/`, judul baru dimulai dan tidak pernah ditutup, jadi isi di bawahnya ikut terseret jadi judul."],
      ["Browser otomatis menghapus judulnya", "Browser tidak menghapus isi yang kamu tulis."],
    ],
  }, {
    title: "The missing slash",
    prompt: "You write `<h1>Today's Menu<h1>` and below it `<p>Coconut rice</p>`. What will you most likely see?",
    hint: "The second tag has no `/`, so the browser treats it as a new opening tag.",
    options: [
      ["Everything looks normal", "Browsers forgive many mistakes, but this one changes the page."],
      ["A blank page with an error message", "HTML never shows error messages on the page."],
      ["The text after it also shows as a big heading", "Right. Without `/`, a new heading starts and never closes, so the content below gets pulled into it."],
      ["The browser deletes the heading", "Browsers don't delete what you wrote."],
    ],
  }),

  quiz("html-struktur-01", 0, {
    title: "Di mana judul tab muncul?",
    prompt: "Teks di dalam elemen `<title>` akan tampil di mana?",
    hint: "Elemen ini ada di `<head>`, bagian yang berisi informasi tentang halaman.",
    options: [
      ["Di tab browser dan hasil pencarian", "Betul. `<title>` ada di `<head>`, jadi tidak tampil di dalam halaman."],
      ["Sebagai judul besar di atas halaman", "Judul besar di halaman dibuat dengan `<h1>` di dalam `<body>`."],
      ["Di bagian paling bawah halaman", "`<title>` sama sekali tidak tampil di area halaman."],
      ["Tidak tampil di mana pun", "Ia tidak tampil di halaman, tapi tetap tampil di tab browser."],
    ],
  }, {
    title: "Where does the tab title show?",
    prompt: "Where does the text inside `<title>` appear?",
    hint: "This element lives in `<head>`, the part with information about the page.",
    options: [
      ["In the browser tab and search results", "Right. `<title>` is in `<head>`, so it doesn't show inside the page."],
      ["As a big heading at the top of the page", "Big on-page headings are made with `<h1>` inside `<body>`."],
      ["At the very bottom of the page", "`<title>` never shows in the page area."],
      ["Nowhere at all", "It isn't in the page, but it does show in the browser tab."],
    ],
  }),
  blank("html-struktur-02", "<!DOCTYPE [[0]]>\n<html [[1]]=\"id\">", [["html"], ["lang"]], {
    title: "Kerangka dokumen",
    prompt: "Lengkapi baris pembuka dokumen HTML modern dan atribut bahasanya.",
    hint: "Baris pertama menyebut jenis dokumennya. Atribut bahasa namanya singkatan dari language.",
    explain: "`<!DOCTYPE html>` menandai dokumen HTML5. `lang=\"id\"` memberi tahu browser dan pembaca layar bahwa isinya berbahasa Indonesia.",
  }, {
    title: "Document skeleton",
    prompt: "Complete the first line of a modern HTML document and its language attribute.",
    hint: "The first line names the document type. The language attribute is short for language.",
    explain: "`<!DOCTYPE html>` marks an HTML5 document. `lang=\"en\"` (or `\"id\"`) tells browsers and screen readers which language the content is in.",
  }),
  challenge("html-struktur-03", "html", {
    starter: "<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset=\"UTF-8\" />\n    <title>Profil</title>\n  </head>\n  <body>\n    \n  </body>\n</html>",
    solution: "<!DOCTYPE html>\n<html lang=\"id\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <title>Profil</title>\n  </head>\n  <body>\n    <h1>Siti Rahma</h1>\n    <p>Aku dari Medan dan suka menggambar.</p>\n  </body>\n</html>",
    checks: [{ dom: { selector: "html", attr: { lang: "id" } } }, { dom: { selector: "h1", count: 1 } }, { dom: { selector: "body p", exists: true } }],
  }, {
    title: "Halaman profil pertamamu",
    prompt: "Lengkapi dokumen ini: beri bahasa Indonesia (`lang=\"id\"`) pada `<html>`, lalu isi `<body>` dengan satu `<h1>` berisi namamu dan minimal satu paragraf tentang dirimu.",
    hint: "Atribut bahasa ditulis di tag pembuka `<html>`. Isi yang tampil di layar masuk ke `<body>`.",
    explain: "Semua yang tampil di layar ada di `<body>`. Satu halaman sebaiknya punya tepat satu `<h1>`.",
    tests: ["<html> memakai lang=\"id\"", "Ada tepat satu <h1>", "Ada paragraf <p>"],
  }, {
    title: "Your first profile page",
    prompt: "Complete this document: give `<html>` the Indonesian language (`lang=\"id\"`), then fill `<body>` with one `<h1>` holding your name and at least one paragraph about you.",
    hint: "The language attribute goes in the `<html>` opening tag. Everything shown on screen goes in `<body>`.",
    explain: "Everything visible lives in `<body>`. A page should have exactly one `<h1>`.",
    tests: ["<html> uses lang=\"id\"", "Exactly one <h1>", "There is a <p> paragraph"],
  }),
  arrange("html-struktur-04", [
    "<!DOCTYPE html>",
    "<html lang=\"id\">",
    "  <head>",
    "    <title>Toko Kue Mama</title>",
    "  </head>",
    "  <body>",
    "    <h1>Toko Kue Mama</h1>",
    "  </body>",
    "</html>",
  ], {
    title: "Susun kerangkanya",
    prompt: "Urutkan baris-baris ini menjadi dokumen HTML yang benar.",
    hint: "DOCTYPE selalu paling atas. `<head>` datang sebelum `<body>`, dan keduanya ada di dalam `<html>`.",
    explain: "Urutannya selalu: DOCTYPE, buka `html`, `head` (info halaman), `body` (isi yang tampil), lalu tutup `html`.",
  }, {
    title: "Build the skeleton",
    prompt: "Put these lines in order to make a correct HTML document.",
    hint: "DOCTYPE always comes first. `<head>` comes before `<body>`, and both sit inside `<html>`.",
    explain: "The order is always: DOCTYPE, open `html`, `head` (page info), `body` (visible content), then close `html`.",
  }),

  quiz("html-atribut-01", 0, {
    title: "Tempat menulis atribut",
    prompt: "Di bagian mana atribut seperti `href` ditulis?",
    hint: "Lihat lagi anatomi link di materi ini.",
    options: [
      ["Di dalam tag pembuka", "Betul, contohnya `<a href=\"...\">`."],
      ["Di dalam tag penutup", "Tag penutup tidak pernah berisi atribut."],
      ["Di antara tag pembuka dan penutup", "Bagian itu adalah isi elemen, bukan tempat atribut."],
      ["Di file terpisah", "Atribut selalu menempel langsung di elemennya."],
    ],
  }, {
    title: "Where attributes go",
    prompt: "Where do attributes like `href` go?",
    hint: "Look at the link anatomy in this lesson again.",
    options: [
      ["Inside the opening tag", "Right, for example `<a href=\"...\">`."],
      ["Inside the closing tag", "Closing tags never hold attributes."],
      ["Between the opening and closing tags", "That part is the content, not a place for attributes."],
      ["In a separate file", "Attributes always sit right on their element."],
    ],
  }),
  blank("html-atribut-02", "<img [[0]]=\"nasi-goreng.jpg\" [[1]]=\"Nasi goreng dengan telur mata sapi\" />", [["src"], ["alt"]], {
    title: "Gambar dengan deskripsi",
    prompt: "Lengkapi atribut untuk alamat gambar dan deskripsinya.",
    hint: "Satu atribut berisi sumber gambar, satu lagi berisi teks alternatif.",
    explain: "`src` (source) berisi alamat file gambar. `alt` berisi deskripsi yang dibacakan pembaca layar dan muncul kalau gambar gagal dimuat.",
  }, {
    title: "An image with a description",
    prompt: "Fill in the attributes for the image address and its description.",
    hint: "One attribute holds the image source, the other the alternative text.",
    explain: "`src` (source) holds the image file's address. `alt` holds the description read by screen readers and shown when the image fails to load.",
  }),
  challenge("html-atribut-03", "html", {
    starter: "<!-- Tulis link-mu di sini -->\n",
    solution: "<a href=\"https://id.wikipedia.org\" target=\"_blank\">Wikipedia</a>",
    checks: [
      { dom: { selector: "a", exists: true } },
      { dom: { selector: "a", attr: { href: "https://id.wikipedia.org" } } },
      { dom: { selector: "a", attr: { target: "_blank" } } },
      { dom: { selector: "a", text: "Wikipedia" } },
    ],
  }, {
    title: "Link yang terbuka di tab baru",
    prompt: "Buat satu link bertuliskan Wikipedia yang menuju https://id.wikipedia.org dan terbuka di tab baru.",
    hint: "Kamu butuh dua atribut: satu untuk alamat tujuan, satu untuk membuka tab baru.",
    explain: "`href` menentukan tujuan, `target=\"_blank\"` membuka tab baru, dan teks di antara tag adalah tulisan yang bisa diklik.",
    tests: ["Ada elemen <a>", "href menuju Wikipedia", "Terbuka di tab baru", "Teks link: Wikipedia"],
  }, {
    title: "A link that opens in a new tab",
    prompt: "Make one link that says Wikipedia, goes to https://id.wikipedia.org and opens in a new tab.",
    hint: "You need two attributes: one for the destination, one to open a new tab.",
    explain: "`href` sets the destination, `target=\"_blank\"` opens a new tab, and the text between the tags is what people click.",
    tests: ["There is an <a> element", "href goes to Wikipedia", "Opens in a new tab", "Link text: Wikipedia"],
  }),
  quiz("html-atribut-04", 3, {
    title: "Mana yang bersarang dengan benar?",
    prompt: "Pilih kode yang urutan tag pembuka dan penutupnya benar.",
    hint: "Yang dibuka terakhir harus ditutup pertama, seperti kotak di dalam kotak.",
    options: [
      ["`<p><strong>Promo</p></strong>`", "`<p>` ditutup saat `<strong>` di dalamnya masih terbuka. Tagnya bersilangan."],
      ["`<strong><p>Promo</strong></p>`", "Sama-sama bersilangan, hanya urutannya dibalik."],
      ["`<p><strong>Promo</p>`", "`<strong>` tidak pernah ditutup."],
      ["`<p><strong>Promo</strong></p>`", "Betul. `<strong>` dibuka terakhir dan ditutup pertama, jadi ia utuh di dalam `<p>`."],
    ],
  }, {
    title: "Which one nests correctly?",
    prompt: "Pick the code where opening and closing tags are in the right order.",
    hint: "The last one opened must be the first one closed, like a box inside a box.",
    options: [
      ["`<p><strong>Sale</p></strong>`", "`<p>` closes while `<strong>` inside it is still open. The tags cross."],
      ["`<strong><p>Sale</strong></p>`", "Also crossed, just in the other order."],
      ["`<p><strong>Sale</p>`", "`<strong>` is never closed."],
      ["`<p><strong>Sale</strong></p>`", "Right. `<strong>` opens last and closes first, so it sits whole inside `<p>`."],
    ],
  }),

  blank("html-komentar-01", "[[0]] TODO: tambah foto menu [[1]]\n<h1>Menu Warung</h1>", [["<!--"], ["-->"]], {
    title: "Tulis komentar",
    prompt: "Ubah baris pertama menjadi komentar supaya tidak tampil di halaman.",
    hint: "Komentar HTML dibuka dengan tanda seru dan dua strip, lalu ditutup dengan dua strip.",
    explain: "Semua yang ada di antara `<!--` dan `-->` diabaikan browser. Cocok untuk catatan bagi dirimu atau rekan tim.",
  }, {
    title: "Write a comment",
    prompt: "Turn the first line into a comment so it doesn't show on the page.",
    hint: "HTML comments open with an exclamation mark and two dashes, and close with two dashes.",
    explain: "Everything between `<!--` and `-->` is ignored by the browser. Handy for notes to yourself or your team.",
  }),
  quiz("html-komentar-02", 1, {
    title: "Spasi yang menghilang",
    prompt: "Kamu menulis `<p>Halo         dunia</p>` (banyak spasi) lalu menekan Enter 3 kali sebelum `dunia`. Bagaimana tampilannya?",
    hint: "Browser meringkas spasi dan baris baru di dalam teks.",
    options: [
      ["Persis seperti yang diketik, dengan semua spasi dan baris baru", "Itu hanya terjadi di dalam `<pre>`."],
      ["`Halo dunia`, dengan satu spasi di satu baris", "Betul. Berapa pun spasi dan Enter-nya, browser meringkasnya jadi satu spasi."],
      ["`Halodunia`, tanpa spasi", "Spasinya tidak hilang semua, hanya diringkas jadi satu."],
      ["Muncul error karena spasinya terlalu banyak", "HTML tidak pernah error karena spasi."],
    ],
  }, {
    title: "Disappearing spaces",
    prompt: "You write `<p>Hello         world</p>` (lots of spaces) and press Enter 3 times before `world`. How does it look?",
    hint: "Browsers collapse spaces and line breaks inside text.",
    options: [
      ["Exactly as typed, with every space and line break", "That only happens inside `<pre>`."],
      ["`Hello world`, one space on one line", "Right. However many spaces and Enters, the browser collapses them into one space."],
      ["`Helloworld`, with no space", "Not every space disappears; they collapse into one."],
      ["An error because there are too many spaces", "HTML never errors because of spaces."],
    ],
  }),
  quiz("html-komentar-03", 2, {
    title: "Mengintip halaman orang",
    prompt: "Kamu ingin tahu elemen apa yang dipakai untuk judul di sebuah website. Cara tercepat?",
    hint: "Ada menu klik kanan yang langsung membuka DevTools di elemen itu.",
    options: [
      ["Mengirim email ke pembuatnya", "Bisa, tapi lama. Kode HTML setiap halaman bisa kamu lihat sendiri."],
      ["Mengunduh seluruh website", "Tidak perlu. Browser sudah menyimpan HTML-nya."],
      ["Klik kanan judulnya, lalu pilih Inspect (Periksa)", "Betul. DevTools terbuka dan langsung menyorot elemen judul itu di pohon HTML."],
      ["Menebak dari warnanya", "Warna diatur CSS, tidak menunjukkan elemennya."],
    ],
  }, {
    title: "Peeking at other pages",
    prompt: "You want to know which element a website uses for its heading. What's the fastest way?",
    hint: "There's a right-click menu item that opens DevTools right at that element.",
    options: [
      ["Email the person who made it", "Possible, but slow. You can read any page's HTML yourself."],
      ["Download the whole website", "No need. The browser already has the HTML."],
      ["Right-click the heading and choose Inspect", "Right. DevTools opens and highlights that heading element in the HTML tree."],
      ["Guess from its color", "Colors come from CSS and don't reveal the element."],
    ],
  }),
  // 02 Teks dan Format
  quiz("html-heading-01", 1, {
    title: "Berapa banyak h1?",
    prompt: "Kamu membuat halaman artikel resep. Berapa `<h1>` yang sebaiknya ada di halaman itu?",
    hint: "Ingat daftar isi buku: judul bukunya ada berapa?",
    options: [
      ["Sebanyak mungkin, supaya tulisannya besar", "Ukuran diatur CSS. Banyak `<h1>` membuat kerangka halaman membingungkan."],
      ["Satu, untuk judul utama halaman", "Betul. Bagian-bagian di bawahnya memakai `<h2>`, `<h3>`, dan seterusnya."],
      ["Tidak ada, mulai dari `<h2>` saja", "Halaman tetap butuh judul utama, dan itu tugas `<h1>`."],
      ["Satu untuk setiap paragraf", "Paragraf memakai `<p>`, bukan heading."],
    ],
  }, {
    title: "How many h1s?",
    prompt: "You're building a recipe article page. How many `<h1>` elements should it have?",
    hint: "Think of a book's table of contents: how many book titles are there?",
    options: [
      ["As many as possible, so the text is big", "Size comes from CSS. Many `<h1>`s make the page outline confusing."],
      ["One, for the page's main title", "Right. Sections below it use `<h2>`, `<h3>` and so on."],
      ["None, start from `<h2>`", "The page still needs a main title, and that's the job of `<h1>`."],
      ["One for every paragraph", "Paragraphs use `<p>`, not headings."],
    ],
  }),
  blank("html-heading-02", "<h1>Resep Nasi Goreng</h1>\n<[[0]]>Bahan</[[1]]>\n<h3>Bumbu halus</h3>\n<p>Jl. Kenanga 7[[2]]Yogyakarta</p>", [["h2"], ["h2"], ["<br>", "<br/>", "<br />"]], {
    title: "Tingkat heading dan baris baru",
    prompt: "Isi heading yang tepat untuk bab \"Bahan\" (di antara `h1` dan `h3`), lalu pindahkan \"Yogyakarta\" ke baris baru tanpa membuat paragraf baru.",
    hint: "Turun satu tingkat dari `h1`. Untuk baris baru di dalam paragraf ada void element dua huruf.",
    explain: "Bab di bawah `h1` memakai `h2`, dan sub-babnya `h3`. `<br>` memindahkan teks ke baris baru di dalam paragraf yang sama.",
  }, {
    title: "Heading levels and line breaks",
    prompt: "Fill in the right heading for the \"Ingredients\" section (between `h1` and `h3`), then move \"Yogyakarta\" to a new line without starting a new paragraph.",
    hint: "One level down from `h1`. For a line break inside a paragraph there's a two-letter void element.",
    explain: "A section under `h1` uses `h2`, and its subsection `h3`. `<br>` moves text to a new line inside the same paragraph.",
  }),
  challenge("html-heading-03", "html", {
    starter: "<!-- Halaman resep: satu h1, dua h2, dan alamat dengan <br> -->\n",
    solution: "<h1>Resep Es Teh</h1>\n<h2>Bahan</h2>\n<p>Teh, gula, es batu.</p>\n<h2>Beli di</h2>\n<p>Warung Bu Siti<br>Jl. Kenanga 7</p>",
    checks: [{ dom: { selector: "h1", count: 1 } }, { dom: { selector: "h2", count: 2 } }, { dom: { selector: "p br", exists: true } }],
  }, {
    title: "Halaman resep mini",
    prompt: "Buat halaman resep dengan satu `<h1>` (nama resep), dua `<h2>` (misalnya \"Bahan\" dan \"Beli di\"), dan satu paragraf alamat yang memakai `<br>` untuk pindah baris.",
    hint: "Setiap `<h2>` boleh diikuti paragraf `<p>`. Taruh `<br>` di dalam paragraf alamat.",
    explain: "Kerangka yang rapi: satu `h1` sebagai judul, `h2` untuk setiap bagian, dan `<br>` untuk baris baru di dalam alamat.",
    tests: ["Ada tepat satu <h1>", "Ada tepat dua <h2>", "Ada <br> di dalam paragraf"],
  }, {
    title: "A mini recipe page",
    prompt: "Build a recipe page with one `<h1>` (the recipe name), two `<h2>`s (say \"Ingredients\" and \"Where to buy\"), and an address paragraph that uses `<br>` for a line break.",
    hint: "Each `<h2>` can be followed by a `<p>`. Put `<br>` inside the address paragraph.",
    explain: "A tidy outline: one `h1` as the title, an `h2` for each section, and `<br>` for line breaks inside an address.",
    tests: ["Exactly one <h1>", "Exactly two <h2>s", "A <br> inside a paragraph"],
  }),

  quiz("html-format-01", 2, {
    title: "Teks peringatan",
    prompt: "Kamu menulis: \"Peringatan: lantai licin!\". Elemen mana yang paling tepat untuk kata \"Peringatan\"?",
    hint: "Pilih berdasarkan makna, bukan tampilan.",
    options: [
      ["`<b>`", "Tampilannya tebal, tapi tidak membawa makna \"penting\"."],
      ["`<h1>`", "Heading untuk judul, bukan kata di dalam kalimat."],
      ["`<strong>`", "Betul. `<strong>` berarti penting atau mendesak, dan pembaca layar menyampaikannya dengan tegas."],
      ["`<mark>`", "`<mark>` untuk sorotan, misalnya kata yang sedang dicari."],
    ],
  }, {
    title: "Warning text",
    prompt: "You write: \"Warning: slippery floor!\". Which element fits the word \"Warning\" best?",
    hint: "Choose by meaning, not looks.",
    options: [
      ["`<b>`", "It looks bold, but carries no \"important\" meaning."],
      ["`<h1>`", "Headings are for titles, not words inside a sentence."],
      ["`<strong>`", "Right. `<strong>` means important or urgent, and screen readers convey it firmly."],
      ["`<mark>`", "`<mark>` is for highlighting, like a word someone searched for."],
    ],
  }),
  blank("html-format-02", "<p>Harga: <[[0]]>Rp30.000</[[1]]> <[[2]]>Rp22.000</[[3]]></p>", [["del"], ["del"], ["ins"], ["ins"]], {
    title: "Harga diskon",
    prompt: "Tandai harga lama sebagai teks yang dihapus dan harga baru sebagai teks yang ditambahkan.",
    hint: "Singkatan dari delete dan insert.",
    explain: "`<del>` menandai yang dihapus (tampil dicoret), `<ins>` menandai yang ditambahkan. Keduanya menjelaskan apa yang berubah.",
  }, {
    title: "Sale price",
    prompt: "Mark the old price as deleted text and the new price as inserted text.",
    hint: "Short for delete and insert.",
    explain: "`<del>` marks what was removed (shown struck through), `<ins>` marks what was added. Together they explain what changed.",
  }),
  challenge("html-format-03", "html", {
    starter: "<p>Rumus air: H2O</p>\n<p>Luas persegi: s2</p>\n<p>Bagian ini penting untuk ujian.</p>\n",
    solution: "<p>Rumus air: H<sub>2</sub>O</p>\n<p>Luas persegi: s<sup>2</sup></p>\n<p>Bagian ini <mark>penting</mark> untuk ujian.</p>\n",
    checks: [{ dom: { selector: "sub", text: "2" } }, { dom: { selector: "sup", text: "2" } }, { dom: { selector: "mark", text: "penting" } }],
  }, {
    title: "Catatan pelajaran",
    prompt: "Rapikan catatan ini: jadikan angka 2 di H2O sebagai subscript, angka 2 di s2 sebagai superscript (pangkat), dan sorot kata \"penting\".",
    hint: "`sub` turun ke bawah, `sup` naik ke atas, dan sorotan stabilo memakai `mark`.",
    explain: "`<sub>` untuk rumus kimia, `<sup>` untuk pangkat, dan `<mark>` untuk menyorot kata.",
    tests: ["Ada <sub> berisi 2", "Ada <sup> berisi 2", "Kata \"penting\" disorot dengan <mark>"],
  }, {
    title: "Study notes",
    prompt: "Tidy these notes (keep the Indonesian text): make the 2 in H2O a subscript, the 2 in s2 a superscript (a power), and highlight the word \"penting\" (important).",
    hint: "`sub` drops down, `sup` goes up, and a highlighter uses `mark`.",
    explain: "`<sub>` for chemical formulas, `<sup>` for powers, and `<mark>` to highlight a word.",
    tests: ["A <sub> containing 2", "A <sup> containing 2", "The word \"penting\" highlighted with <mark>"],
  }),

  quiz("html-kutipan-01", 1, {
    title: "Kutipan di tengah kalimat",
    prompt: "Di tengah sebuah kalimat kamu mengutip ucapan singkat ibumu. Elemen apa yang tepat?",
    hint: "Satu elemen untuk kutipan panjang yang berdiri sendiri, satu lagi untuk kutipan pendek di dalam kalimat.",
    options: [
      ["`<blockquote>`", "`<blockquote>` untuk kutipan panjang yang berdiri sendiri sebagai blok."],
      ["`<q>`", "Betul. `<q>` untuk kutipan pendek di dalam kalimat, dan browser menambahkan tanda kutipnya."],
      ["`<cite>`", "`<cite>` untuk judul karya seperti buku atau film."],
      ["`<abbr>`", "`<abbr>` untuk singkatan."],
    ],
  }, {
    title: "A quote mid-sentence",
    prompt: "In the middle of a sentence you quote something short your mom said. Which element fits?",
    hint: "One element is for long standalone quotes, another for short quotes inside a sentence.",
    options: [
      ["`<blockquote>`", "`<blockquote>` is for long quotes that stand alone as a block."],
      ["`<q>`", "Right. `<q>` is for short quotes inside a sentence, and the browser adds the quote marks."],
      ["`<cite>`", "`<cite>` is for the title of a work, like a book or film."],
      ["`<abbr>`", "`<abbr>` is for abbreviations."],
    ],
  }),
  blank("html-kutipan-02", "<p>Bawa <abbr [[0]]=\"Kartu Tanda Penduduk\">KTP</abbr> saat mendaftar.</p>\n<[[1]]><code>let a = 1;\n  let b = 2;</code></[[2]]>", [["title"], ["pre"], ["pre"]], {
    title: "Singkatan dan blok kode",
    prompt: "Beri kepanjangan pada singkatan KTP, lalu bungkus kode supaya spasi dan baris barunya tetap terjaga.",
    hint: "Kepanjangan muncul saat mouse diarahkan, seperti tooltip. Elemen penjaga spasi namanya singkatan dari preformatted.",
    explain: "`<abbr title=\"...\">` menyimpan kepanjangan singkatan. `<pre>` menampilkan teks persis seperti diketik, jadi cocok untuk kode.",
  }, {
    title: "Abbreviations and code blocks",
    prompt: "Give the abbreviation KTP (Indonesian ID card) its full form, then wrap the code so its spaces and line breaks are kept.",
    hint: "The full form appears on hover, like a tooltip. The space-keeping element is short for preformatted.",
    explain: "`<abbr title=\"...\">` holds an abbreviation's full form. `<pre>` shows text exactly as typed, so it suits code.",
  }),
  quiz("html-kutipan-03", 3, {
    title: "Menampilkan tag sebagai teks",
    prompt: "Kamu ingin halaman menampilkan tulisan `<p>` apa adanya, bukan membuat paragraf. Apa yang kamu ketik?",
    hint: "Tanda kurung sudut perlu diganti kode khusus yang diawali `&` dan diakhiri `;`.",
    options: [
      ["`<p>`", "Browser akan menganggapnya tag paragraf sungguhan."],
      ["`<code><p></code>`", "`<code>` memberi makna kode, tapi tidak mencegah browser membaca `<p>` sebagai tag."],
      ["`\"<p>\"`", "Tanda kutip tidak mengubah apa pun, `<p>` tetap dibaca sebagai tag."],
      ["`&lt;p&gt;`", "Betul. `&lt;` tampil sebagai `<` dan `&gt;` tampil sebagai `>`."],
    ],
  }, {
    title: "Showing a tag as text",
    prompt: "You want the page to literally show `<p>`, not create a paragraph. What do you type?",
    hint: "The angle brackets need special codes that start with `&` and end with `;`.",
    options: [
      ["`<p>`", "The browser will treat it as a real paragraph tag."],
      ["`<code><p></code>`", "`<code>` marks it as code but doesn't stop the browser reading `<p>` as a tag."],
      ["`\"<p>\"`", "Quotes change nothing; `<p>` is still read as a tag."],
      ["`&lt;p&gt;`", "Right. `&lt;` shows as `<` and `&gt;` shows as `>`."],
    ],
  }),
  // 03 Link dan Media
  quiz("html-link-01", 2, {
    title: "Link ke bagian halaman",
    prompt: "Kamu punya link `<a href=\"#kontak\">Hubungi kami</a>`. Ke mana halaman meluncur saat link diklik?",
    hint: "Tanda `#` artinya \"cari elemen dengan id ini\".",
    options: [
      ["Ke file bernama kontak.html", "Itu kalau `href=\"kontak.html\"`. Tanda `#` menunjuk ke dalam halaman yang sama."],
      ["Ke paling atas halaman", "Itu `href=\"#\"` saja, tanpa nama."],
      ["Ke elemen yang punya `id=\"kontak\"`", "Betul. Browser mencari elemen dengan id itu lalu menggulir ke sana."],
      ["Ke elemen yang punya `class=\"kontak\"`", "Link `#` mencari `id`, bukan `class`."],
    ],
  }, {
    title: "Linking to part of a page",
    prompt: "You have the link `<a href=\"#contact\">Contact us</a>`. Where does the page scroll when it's clicked?",
    hint: "`#` means \"find the element with this id\".",
    options: [
      ["To a file named contact.html", "That would be `href=\"contact.html\"`. `#` points inside the same page."],
      ["To the very top of the page", "That's a bare `href=\"#\"` with no name."],
      ["To the element with `id=\"contact\"`", "Right. The browser finds the element with that id and scrolls to it."],
      ["To the element with `class=\"contact\"`", "`#` links look for an `id`, not a `class`."],
    ],
  }),
  blank("html-link-02", "<a [[0]]=\"mailto:halo@tokokue.id\">Kirim email</a>\n<a href=\"[[1]]+6281200000000\">Telepon kami</a>\n<a href=\"https://www.openstreetmap.org\" target=\"[[2]]\">Buka peta</a>", [["href"], ["tel:"], ["_blank"]], {
    title: "Email, telepon, dan tab baru",
    prompt: "Lengkapi atribut tujuan link email, awalan untuk nomor telepon, dan nilai untuk membuka tab baru.",
    hint: "Atribut tujuan link selalu sama. Awalan telepon tiga huruf plus titik dua. Tab baru diawali garis bawah.",
    explain: "`href` menyimpan tujuan, `tel:` membuka aplikasi telepon, dan `target=\"_blank\"` membuka tab baru.",
  }, {
    title: "Email, phone and new tabs",
    prompt: "Fill in the email link's destination attribute, the prefix for a phone number, and the value that opens a new tab.",
    hint: "A link's destination attribute is always the same. The phone prefix is three letters plus a colon. New tab starts with an underscore.",
    explain: "`href` holds the destination, `tel:` opens the phone app, and `target=\"_blank\"` opens a new tab.",
  }),
  challenge("html-link-03", "html", {
    starter: "<nav>\n  <!-- link ke bagian kontak -->\n</nav>\n\n<h1>Toko Kue Mama</h1>\n<p>Kue basah dan kering.</p>\n\n<!-- bagian kontak: h2 dengan id, lalu link email -->\n",
    solution: "<nav>\n  <a href=\"#kontak\">Kontak</a>\n</nav>\n\n<h1>Toko Kue Mama</h1>\n<p>Kue basah dan kering.</p>\n\n<h2 id=\"kontak\">Kontak</h2>\n<a href=\"mailto:halo@tokokue.id\">halo@tokokue.id</a>\n",
    checks: [{ dom: { selector: "nav a[href=\"#kontak\"]", exists: true } }, { dom: { selector: "h2#kontak", exists: true } }, { dom: { selector: "a[href^=\"mailto:\"]", exists: true } }],
  }, {
    title: "Navigasi ke bagian kontak",
    prompt: "Di dalam `<nav>`, buat link ke `#kontak`. Lalu di bawah, buat `<h2>` dengan `id=\"kontak\"`, dan sebuah link email memakai `mailto:`.",
    hint: "Link memakai `href=\"#kontak\"`, dan heading tujuannya memakai `id=\"kontak\"` (tanpa `#`).",
    explain: "`#kontak` di link mencocokkan `id=\"kontak\"` di heading. `mailto:` membuka aplikasi email.",
    tests: ["Ada link ke #kontak di dalam <nav>", "Ada <h2 id=\"kontak\">", "Ada link mailto:"],
  }, {
    title: "Navigate to the contact section",
    prompt: "Inside `<nav>`, make a link to `#kontak`. Then below, add an `<h2>` with `id=\"kontak\"`, and an email link using `mailto:`.",
    hint: "The link uses `href=\"#kontak\"`, and its target heading uses `id=\"kontak\"` (no `#`).",
    explain: "`#kontak` in the link matches `id=\"kontak\"` on the heading. `mailto:` opens the email app.",
    tests: ["A link to #kontak inside <nav>", "An <h2 id=\"kontak\">", "A mailto: link"],
  }),

  quiz("html-path-01", 1, {
    title: "Pulang ke beranda",
    prompt: "Kamu menulis kode di `menu/kue-basah.html`. File `index.html` ada satu folder di atasnya. Path mana yang benar?",
    hint: "Kamu harus keluar dulu dari folder `menu/`.",
    options: [
      ["`index.html`", "Ini mencari `menu/index.html`, yang tidak ada."],
      ["`../index.html`", "Betul. `../` naik satu folder, keluar dari `menu/`, lalu menemukan `index.html`."],
      ["`menu/index.html`", "Ini mencari `menu/menu/index.html`."],
      ["`C:/toko-kue/index.html`", "Alamat komputermu tidak ada di komputer pengunjung."],
    ],
  }, {
    title: "Back to the home page",
    prompt: "You're writing code in `menu/cakes.html`. The `index.html` file is one folder up. Which path is right?",
    hint: "You have to step out of the `menu/` folder first.",
    options: [
      ["`index.html`", "That looks for `menu/index.html`, which doesn't exist."],
      ["`../index.html`", "Right. `../` goes up one folder, out of `menu/`, and finds `index.html`."],
      ["`menu/index.html`", "That looks for `menu/menu/index.html`."],
      ["`C:/cake-shop/index.html`", "Your computer's paths don't exist on visitors' computers."],
    ],
  }),
  blank("html-path-02", "<!-- di index.html -->\n<img src=\"[[0]]/logo.png\" alt=\"Logo Toko Kue Mama\">\n\n<!-- di menu/kue-kering.html -->\n<a href=\"[[1]]index.html\">Beranda</a>", [["gambar"], ["../"]], {
    title: "Petunjuk arah",
    prompt: "Pakai peta folder di materi. Dari `index.html`, masuk ke folder gambar. Dari `menu/kue-kering.html`, naik satu folder ke beranda.",
    hint: "Masuk folder: tulis nama foldernya. Naik folder: dua titik dan garis miring.",
    explain: "`gambar/logo.png` masuk ke folder `gambar`. `../index.html` naik dari `menu/` ke folder paling atas.",
  }, {
    title: "Giving directions",
    prompt: "Use the folder map from the lesson. From `index.html`, go into the `gambar` (images) folder. From `menu/kue-kering.html`, go up one folder to the home page.",
    hint: "Into a folder: write its name. Up a folder: two dots and a slash.",
    explain: "`gambar/logo.png` enters the `gambar` folder. `../index.html` climbs from `menu/` to the top folder.",
  }),
  quiz("html-path-03", 3, {
    title: "Nama file yang aman",
    prompt: "Nama file mana yang paling aman dipakai di website?",
    hint: "Ingat tiga aturan anti-tersesat: huruf kecil, tanpa spasi, garis miring biasa.",
    options: [
      ["`Kue Lapis.JPG`", "Ada spasi dan huruf besar. Di server, `Kue Lapis.JPG` dan `kue lapis.jpg` dianggap berbeda."],
      ["`kue lapis.jpg`", "Spasi di nama file berubah jadi `%20` di alamat dan sering bikin salah ketik."],
      ["`KUE_LAPIS.jpg`", "Huruf besar rawan salah ketik di path."],
      ["`kue-lapis.jpg`", "Betul. Huruf kecil semua dan spasi diganti tanda strip."],
    ],
  }, {
    title: "A safe file name",
    prompt: "Which file name is safest to use on a website?",
    hint: "Remember the three rules: lowercase, no spaces, forward slashes.",
    options: [
      ["`Layer Cake.JPG`", "Spaces and capitals. On a server, `Layer Cake.JPG` and `layer cake.jpg` are different files."],
      ["`layer cake.jpg`", "Spaces turn into `%20` in addresses and cause typos."],
      ["`LAYER_CAKE.jpg`", "Capitals are easy to mistype in paths."],
      ["`layer-cake.jpg`", "Right. All lowercase, with dashes instead of spaces."],
    ],
  }),

  quiz("html-gambar-01", 2, {
    title: "alt yang paling baik",
    prompt: "Foto di halaman resep menampilkan sepiring nasi goreng dengan telur ceplok dan kerupuk. `alt` mana yang paling baik?",
    hint: "Bayangkan kamu menceritakan fotonya lewat telepon.",
    options: [
      ["`alt=\"gambar\"`", "Semua orang tahu itu gambar. Isinya apa?"],
      ["`alt=\"IMG_2041.jpg\"`", "Nama file tidak menjelaskan apa pun."],
      ["`alt=\"Nasi goreng dengan telur ceplok dan kerupuk\"`", "Betul. Singkat, spesifik, dan menggambarkan isi foto."],
      ["`alt=\"\"`", "Kosong hanya untuk gambar hiasan. Foto ini justru isi utama resep."],
    ],
  }, {
    title: "The best alt",
    prompt: "A photo on a recipe page shows a plate of fried rice with a fried egg and crackers. Which `alt` is best?",
    hint: "Imagine describing the photo over the phone.",
    options: [
      ["`alt=\"image\"`", "Everyone knows it's an image. What's in it?"],
      ["`alt=\"IMG_2041.jpg\"`", "A file name explains nothing."],
      ["`alt=\"Fried rice with a fried egg and crackers\"`", "Right. Short, specific, and describes the photo."],
      ["`alt=\"\"`", "Empty is only for decorative images. This photo is the recipe's main content."],
    ],
  }),
  blank("html-gambar-02", "<figure>\n  <img src=\"pantai.jpg\" alt=\"Pantai berpasir putih\" width=\"360\" height=\"220\" loading=\"[[2]]\">\n  <[[0]]>Liburan keluarga, 2025.</[[1]]>\n</figure>", [["figcaption"], ["figcaption"], ["lazy"]], {
    title: "Foto berketerangan",
    prompt: "Tambahkan elemen keterangan di dalam `<figure>`, lalu buat gambarnya dimuat belakangan.",
    hint: "Nama elemen keterangan adalah gabungan kata figure dan caption. Muat belakangan = malas dalam bahasa Inggris.",
    explain: "`<figcaption>` memberi keterangan untuk semua pembaca, dan `loading=\"lazy\"` menunda pemuatan gambar sampai dibutuhkan.",
  }, {
    title: "A captioned photo",
    prompt: "Add the caption element inside `<figure>`, then make the image load later.",
    hint: "The caption element name joins the words figure and caption. Loading later is being lazy.",
    explain: "`<figcaption>` adds a caption for every reader, and `loading=\"lazy\"` delays loading the image until it's needed.",
  }),
  challenge("html-gambar-03", "html", {
    starter: "<!-- Buat <figure> berisi gambar dan keterangannya -->\n",
    solution: "<figure>\n  <img src=\"https://picsum.photos/seed/kue/300/200\" alt=\"Kue lapis warna-warni di atas piring\" width=\"300\" height=\"200\">\n  <figcaption>Kue lapis buatan Mama.</figcaption>\n</figure>\n",
    checks: [{ dom: { selector: "figure img", exists: true } }, { dom: { selector: "img[alt]:not([alt=\"\"])", exists: true } }, { dom: { selector: "img[width][height]", exists: true } }, { dom: { selector: "figure figcaption", exists: true } }],
  }, {
    title: "Kartu foto",
    prompt: "Buat `<figure>` berisi `<img>` (boleh pakai `https://picsum.photos/seed/kue/300/200`) dengan `alt` yang deskriptif, `width`, dan `height`, lalu tambahkan `<figcaption>`.",
    hint: "Urutannya: buka `figure`, `img` dengan empat atribut, `figcaption`, tutup `figure`.",
    explain: "Gambar lengkap punya `src`, `alt` yang jelas, dan ukuran. `<figure>` mengikat gambar dengan keterangannya.",
    tests: ["Ada <img> di dalam <figure>", "alt tidak kosong", "Ada width dan height", "Ada <figcaption> di dalam <figure>"],
  }, {
    title: "Photo card",
    prompt: "Build a `<figure>` with an `<img>` (you can use `https://picsum.photos/seed/kue/300/200`) that has a descriptive `alt`, `width` and `height`, then add a `<figcaption>`.",
    hint: "In order: open `figure`, the `img` with four attributes, the `figcaption`, close `figure`.",
    explain: "A complete image has `src`, a clear `alt`, and a size. `<figure>` ties the image to its caption.",
    tests: ["An <img> inside <figure>", "alt isn't empty", "width and height are set", "A <figcaption> inside <figure>"],
  }),

  quiz("html-responsif-01", 0, {
    title: "Arti 800w",
    prompt: "Di `srcset=\"foto-800.jpg 800w\"`, apa arti `800w`?",
    hint: "Huruf w singkatan dari width.",
    options: [
      ["Lebar asli file gambar itu 800 piksel", "Betul. Dengan informasi ini browser bisa memilih file yang paling pas tanpa mengunduh semuanya."],
      ["Gambar harus tampil selebar 800 piksel", "Lebar tampil diatur `sizes` dan CSS, bukan `w`."],
      ["Gambar hanya untuk layar di atas 800 piksel", "Itu urusan `media` di `<source>`."],
      ["Ukuran file 800 KB", "`w` adalah lebar dalam piksel, bukan ukuran file."],
    ],
  }, {
    title: "What 800w means",
    prompt: "In `srcset=\"photo-800.jpg 800w\"`, what does `800w` mean?",
    hint: "The w stands for width.",
    options: [
      ["The image file is really 800 pixels wide", "Right. With this the browser can pick the best file without downloading them all."],
      ["The image must display 800 pixels wide", "Display width comes from `sizes` and CSS, not `w`."],
      ["The image is only for screens over 800 pixels", "That's what `media` on `<source>` does."],
      ["The file size is 800 KB", "`w` is width in pixels, not file size."],
    ],
  }),
  blank("html-responsif-02", "<picture>\n  <[[0]] media=\"(max-width: 500px)\" srcset=\"pasar-kecil.jpg\">\n  <[[1]] src=\"pasar-lebar.jpg\" alt=\"Suasana pasar pagi\" width=\"900\" height=\"300\">\n</picture>", [["source"], ["img"]], {
    title: "Isi picture",
    prompt: "Lengkapi pilihan gambar untuk layar kecil dan gambar cadangan di dalam `<picture>`.",
    hint: "Pilihan memakai elemen yang namanya berarti sumber. Cadangan di paling bawah adalah elemen gambar biasa.",
    explain: "`<source>` berisi pilihan beserta syaratnya. `<img>` wajib ada di paling bawah sebagai cadangan dan tempat `alt`.",
  }, {
    title: "Inside picture",
    prompt: "Complete the small-screen option and the fallback image inside `<picture>`.",
    hint: "Options use the element whose name means source. The fallback at the bottom is a regular image element.",
    explain: "`<source>` holds an option and its condition. `<img>` must be last as the fallback and the place for `alt`.",
  }),
  quiz("html-responsif-03", 1, {
    title: "Source mana yang dipakai?",
    prompt: "Urutan di `<picture>`: `<source media=\"(max-width: 900px)\" srcset=\"sedang.jpg\">`, lalu `<source media=\"(max-width: 500px)\" srcset=\"kecil.jpg\">`, lalu `<img src=\"besar.jpg\">`. Layar HP lebarnya 400 px. Gambar mana yang tampil?",
    hint: "Browser membaca dari atas dan berhenti di yang pertama cocok.",
    options: [
      ["`kecil.jpg`", "Memang paling pas, tapi browser sudah berhenti di source pertama yang cocok."],
      ["`sedang.jpg`", "Betul. 400 px juga memenuhi `max-width: 900px`, dan source itu ada di atas. Urutkan dari yang paling kecil supaya benar."],
      ["`besar.jpg`", "`<img>` hanya dipakai kalau tidak ada source yang cocok."],
      ["Ketiganya diunduh", "Browser hanya mengunduh satu."],
    ],
  }, {
    title: "Which source wins?",
    prompt: "Order inside `<picture>`: `<source media=\"(max-width: 900px)\" srcset=\"medium.jpg\">`, then `<source media=\"(max-width: 500px)\" srcset=\"small.jpg\">`, then `<img src=\"large.jpg\">`. A phone screen is 400 px wide. Which image shows?",
    hint: "The browser reads from the top and stops at the first match.",
    options: [
      ["`small.jpg`", "It fits best, but the browser already stopped at the first matching source."],
      ["`medium.jpg`", "Right. 400 px also matches `max-width: 900px`, and that source comes first. Order them smallest first to fix it."],
      ["`large.jpg`", "`<img>` is only used when no source matches."],
      ["All three download", "The browser downloads just one."],
    ],
  }),

  quiz("html-video-01", 3, {
    title: "Autoplay yang tidak jalan",
    prompt: "Kamu menulis `<video src=\"promo.mp4\" autoplay>` tapi video tidak langsung diputar. Kenapa?",
    hint: "Browser tidak suka halaman yang tiba-tiba bersuara.",
    options: [
      ["Format mp4 tidak didukung", "mp4 didukung hampir semua browser."],
      ["autoplay harus diberi nilai true", "autoplay adalah atribut boolean, cukup ditulis namanya."],
      ["Lupa atribut controls", "controls hanya menampilkan tombol, tidak memengaruhi autoplay."],
      ["Video bersuara diblokir, perlu ditambah muted", "Betul. Browser hanya mengizinkan autoplay untuk video tanpa suara."],
    ],
  }, {
    title: "Autoplay that won't play",
    prompt: "You wrote `<video src=\"promo.mp4\" autoplay>` but the video doesn't start. Why?",
    hint: "Browsers dislike pages that suddenly make noise.",
    options: [
      ["mp4 isn't supported", "Nearly every browser supports mp4."],
      ["autoplay needs the value true", "autoplay is a boolean attribute; its name is enough."],
      ["The controls attribute is missing", "controls only shows buttons; it doesn't affect autoplay."],
      ["Videos with sound are blocked; add muted", "Right. Browsers only allow autoplay for silent videos."],
    ],
  }),
  blank("html-video-02", "<video [[0]] width=\"400\">\n  <[[1]] src=\"rendang.webm\" type=\"video/webm\">\n  <source src=\"rendang.mp4\" type=\"video/mp4\">\n  <track src=\"rendang.vtt\" kind=\"[[2]]\" srclang=\"id\" label=\"Indonesia\">\n</video>", [["controls"], ["source"], ["subtitles"]], {
    title: "Pemutar video lengkap",
    prompt: "Tampilkan tombol kontrol, tambahkan format cadangan pertama, dan jadikan track sebagai teks terjemahan.",
    hint: "Tombol = kontrol. Format cadangan memakai elemen yang sama dengan baris di bawahnya. Teks terjemahan dalam bahasa Inggris.",
    explain: "`controls` memunculkan tombol, setiap `<source>` adalah satu format, dan `kind=\"subtitles\"` menandai track sebagai teks terjemahan.",
  }, {
    title: "A complete video player",
    prompt: "Show the control buttons, add the first fallback format, and make the track a set of subtitles.",
    hint: "Buttons = controls. A format uses the same element as the line below it. Translated captions are subtitles.",
    explain: "`controls` shows the buttons, each `<source>` is one format, and `kind=\"subtitles\"` marks the track as subtitles.",
  }),
  challenge("html-video-03", "html", {
    starter: "<!-- Buat video dengan tombol dan dua format, lalu audio dengan tombol -->\n",
    solution: "<video controls width=\"400\">\n  <source src=\"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm\" type=\"video/webm\">\n  <source src=\"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4\" type=\"video/mp4\">\n</video>\n<audio controls src=\"https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3\"></audio>\n",
    checks: [{ dom: { selector: "video[controls]", exists: true } }, { dom: { selector: "video source", count: 2 } }, { dom: { selector: "audio[controls]", exists: true } }],
  }, {
    title: "Pojok media",
    prompt: "Buat `<video>` dengan tombol kontrol dan dua `<source>` (webm dan mp4), lalu `<audio>` dengan tombol kontrol. Alamat file bisa disalin dari contoh di materi.",
    hint: "`controls` di kedua elemen. Kedua `<source>` ada di dalam `<video>`.",
    explain: "Dua `<source>` memberi browser pilihan format, dan `controls` membuat pengunjung bisa memutar dan menjeda.",
    tests: ["<video> punya controls", "Ada dua <source> di dalam <video>", "<audio> punya controls"],
  }, {
    title: "Media corner",
    prompt: "Make a `<video>` with controls and two `<source>`s (webm and mp4), then an `<audio>` with controls. You can copy file addresses from the lesson examples.",
    hint: "`controls` on both elements. Both `<source>`s go inside `<video>`.",
    explain: "Two `<source>`s give the browser a choice of formats, and `controls` lets visitors play and pause.",
    tests: ["<video> has controls", "Two <source>s inside <video>", "<audio> has controls"],
  }),

  quiz("html-iframe-01", 0, {
    title: "Iframe yang kosong",
    prompt: "Kamu memasang `<iframe src=\"https://www.google.com\">`, tapi isinya kosong atau menolak tampil. Kenapa?",
    hint: "Ingat soal keamanan dan halaman palsu.",
    options: [
      ["Website itu melarang dirinya ditampilkan di iframe", "Betul. Banyak website memasang larangan ini supaya tidak bisa dibungkus halaman penipu."],
      ["Iframe hanya bisa menampilkan file di folder sendiri", "Iframe bisa menampilkan website lain, asal website itu mengizinkan."],
      ["Lupa atribut title", "title penting untuk aksesibilitas, tapi tidak membuat iframe kosong."],
      ["Ukuran iframe terlalu kecil", "Sekecil apa pun, isinya tetap tampil kalau diizinkan."],
    ],
  }, {
    title: "An empty iframe",
    prompt: "You add `<iframe src=\"https://www.google.com\">`, but it stays blank or refuses to load. Why?",
    hint: "Think about security and fake pages.",
    options: [
      ["That site forbids being shown in an iframe", "Right. Many sites set this rule so scam pages can't wrap them."],
      ["Iframes can only show files from your own folder", "Iframes can show other sites, as long as those sites allow it."],
      ["The title attribute is missing", "title matters for accessibility, but doesn't blank the iframe."],
      ["The iframe is too small", "However small, the content shows if it's allowed."],
    ],
  }),
  blank("html-iframe-02", "<iframe src=\"https://www.openstreetmap.org/export/embed.html\" [[0]]=\"Peta lokasi toko\" loading=\"[[1]]\"></iframe>\n\n<!-- di dalam <head> -->\n<link [[2]]=\"icon\" href=\"ikon.svg\">", [["title"], ["lazy"], ["rel"]], {
    title: "Peta dan ikon tab",
    prompt: "Beri deskripsi pada iframe, tunda pemuatannya, lalu lengkapi atribut yang menandai file sebagai ikon tab.",
    hint: "Deskripsi untuk pembaca layar memakai atribut yang sama dengan tooltip. Atribut di `<link>` menjelaskan hubungan (relationship).",
    explain: "`title` menjelaskan isi iframe, `loading=\"lazy\"` menunda pemuatan, dan `rel=\"icon\"` menjadikan file sebagai favicon.",
  }, {
    title: "Map and tab icon",
    prompt: "Describe the iframe, delay its loading, then complete the attribute that marks the file as the tab icon.",
    hint: "The screen-reader description uses the same attribute as tooltips. The `<link>` attribute states the relationship.",
    explain: "`title` describes the iframe, `loading=\"lazy\"` delays loading, and `rel=\"icon\"` makes the file the favicon.",
  }),
  challenge("html-iframe-03", "html", {
    starter: "<h2>Lokasi Toko</h2>\n<!-- Pasang peta OpenStreetMap di sini -->\n",
    solution: "<h2>Lokasi Toko</h2>\n<iframe src=\"https://www.openstreetmap.org/export/embed.html?bbox=110.36%2C-7.81%2C110.38%2C-7.79&layer=mapnik\" title=\"Peta lokasi toko\" width=\"400\" height=\"260\" loading=\"lazy\"></iframe>\n",
    checks: [{ dom: { selector: "iframe", exists: true } }, { dom: { selector: "iframe[title]:not([title=\"\"])", exists: true } }, { dom: { selector: "iframe[width][height]", exists: true } }, { dom: { selector: "iframe", attr: { loading: "lazy" } } }],
  }, {
    title: "Pasang peta toko",
    prompt: "Pasang `<iframe>` peta OpenStreetMap (salin alamatnya dari contoh di materi) dengan `title` yang menjelaskan isinya, `width`, `height`, dan `loading=\"lazy\"`.",
    hint: "Empat atribut selain `src`: title, width, height, loading.",
    explain: "Iframe yang baik selalu punya deskripsi, ukuran, dan dimuat belakangan kalau tidak langsung terlihat.",
    tests: ["Ada <iframe>", "title tidak kosong", "Ada width dan height", "loading=\"lazy\""],
  }, {
    title: "Embed the shop map",
    prompt: "Add an OpenStreetMap `<iframe>` (copy the address from the lesson example) with a `title` describing it, `width`, `height` and `loading=\"lazy\"`.",
    hint: "Four attributes besides `src`: title, width, height, loading.",
    explain: "A good iframe always has a description, a size, and loads lazily when it isn't visible right away.",
    tests: ["There is an <iframe>", "title isn't empty", "width and height are set", "loading=\"lazy\""],
  }),

  // 04 List dan Tabel
  quiz("html-list-01", 1, {
    title: "ul atau ol?",
    prompt: "Kamu menulis langkah-langkah memasang ban sepeda. Elemen daftar apa yang paling tepat?",
    hint: "Tanyakan: kalau urutannya ditukar, apakah hasilnya berubah?",
    options: [
      ["`<ul>`", "`<ul>` untuk daftar yang urutannya tidak penting, seperti daftar belanja."],
      ["`<ol>`", "Betul. Langkah-langkah harus dikerjakan berurutan, jadi pakai daftar bernomor."],
      ["`<dl>`", "`<dl>` untuk pasangan istilah dan penjelasan."],
      ["`<table>`", "Tabel untuk data dua arah, bukan langkah berurutan."],
    ],
  }, {
    title: "ul or ol?",
    prompt: "You're writing the steps to fix a bike tire. Which list element fits best?",
    hint: "Ask: if the order changed, would the result change?",
    options: [
      ["`<ul>`", "`<ul>` is for lists where order doesn't matter, like shopping lists."],
      ["`<ol>`", "Right. Steps must happen in order, so use a numbered list."],
      ["`<dl>`", "`<dl>` is for term and description pairs."],
      ["`<table>`", "Tables are for two-way data, not ordered steps."],
    ],
  }),
  blank("html-list-02", "<[[0]] start=\"3\">\n  <li>Tiriskan mie</li>\n</ol>\n\n<ul>\n  <li>Makanan\n    <[[1]]>\n      <li>Nasi goreng</li>\n    </ul>\n  </[[2]]>\n</ul>", [["ol"], ["ul"], ["li"]], {
    title: "Nomor dan daftar bersarang",
    prompt: "Lengkapi daftar bernomor yang mulai dari 3, lalu daftar bersarang yang benar.",
    hint: "Lihat tag penutup di bawahnya untuk tahu daftar apa yang dibuka. Daftar bersarang ada di dalam butir yang mana?",
    explain: "`start` hanya ada di `<ol>`. Daftar bersarang ditaruh di dalam `<li>`, lalu `<li>` itu ditutup setelahnya.",
  }, {
    title: "Numbers and nested lists",
    prompt: "Complete the numbered list starting at 3, then the correctly nested list.",
    hint: "Check the closing tags below to see which list is opened. Which item does the nested list live in?",
    explain: "`start` only exists on `<ol>`. A nested list goes inside an `<li>`, which closes after it.",
  }),
  challenge("html-list-03", "html", {
    starter: "<nav>\n  <!-- ul berisi 3 link -->\n</nav>\n\n<!-- dl berisi 2 istilah -->\n",
    solution: "<nav>\n  <ul>\n    <li><a href=\"index.html\">Beranda</a></li>\n    <li><a href=\"menu.html\">Menu</a></li>\n    <li><a href=\"kontak.html\">Kontak</a></li>\n  </ul>\n</nav>\n\n<dl>\n  <dt>HTML</dt>\n  <dd>Struktur halaman.</dd>\n  <dt>CSS</dt>\n  <dd>Tampilan halaman.</dd>\n</dl>\n",
    checks: [{ dom: { selector: "nav ul > li > a", count: 3 } }, { dom: { selector: "dl dt", count: 2 } }, { dom: { selector: "dl dd", count: 2 } }],
  }, {
    title: "Menu dan kamus mini",
    prompt: "Di dalam `<nav>`, buat `<ul>` berisi tiga `<li>`, masing-masing berisi satu link. Lalu buat `<dl>` dengan dua istilah (`<dt>`) dan penjelasannya (`<dd>`).",
    hint: "Polanya `<li><a href=\"...\">...</a></li>`. Di `<dl>`, setiap `<dt>` diikuti `<dd>`.",
    explain: "Menu navigasi adalah daftar link, dan `<dl>` cocok untuk pasangan istilah dan penjelasan.",
    tests: ["Ada 3 link di dalam <li> di <nav>", "Ada 2 <dt>", "Ada 2 <dd>"],
  }, {
    title: "Menu and mini glossary",
    prompt: "Inside `<nav>`, make a `<ul>` with three `<li>`s, each holding one link. Then make a `<dl>` with two terms (`<dt>`) and their descriptions (`<dd>`).",
    hint: "The pattern is `<li><a href=\"...\">...</a></li>`. In `<dl>`, each `<dt>` is followed by a `<dd>`.",
    explain: "A navigation menu is a list of links, and `<dl>` suits term and description pairs.",
    tests: ["3 links inside <li>s in <nav>", "2 <dt>s", "2 <dd>s"],
  }),

  quiz("html-tabel-01", 2, {
    title: "Sel judul",
    prompt: "Di tabel harga, sel bertuliskan \"Menu\" dan \"Harga\" di baris paling atas sebaiknya memakai elemen apa?",
    hint: "Satu elemen sel untuk data, satu lagi untuk judul (header).",
    options: [
      ["`<td>`", "`<td>` untuk isi data. Judul kolom butuh elemen yang memberi makna \"judul\"."],
      ["`<tr>`", "`<tr>` adalah baris, bukan sel."],
      ["`<th>`", "Betul. `<th>` menandai judul, dan pembaca layar membacakannya bersama setiap isi sel di kolom itu."],
      ["`<caption>`", "`<caption>` adalah judul seluruh tabel, bukan judul kolom."],
    ],
  }, {
    title: "Header cells",
    prompt: "In a price table, which element should the \"Menu\" and \"Price\" cells in the top row use?",
    hint: "One cell element is for data, another for headers.",
    options: [
      ["`<td>`", "`<td>` is for data. Column titles need an element that means \"header\"."],
      ["`<tr>`", "`<tr>` is a row, not a cell."],
      ["`<th>`", "Right. `<th>` marks a header, and screen readers read it with every cell in that column."],
      ["`<caption>`", "`<caption>` is the title of the whole table, not a column."],
    ],
  }),
  arrange("html-tabel-02", [
    "<table>",
    "  <caption>Daftar Harga</caption>",
    "  <thead>",
    "    <tr><th>Menu</th><th>Harga</th></tr>",
    "  </thead>",
    "  <tbody>",
    "    <tr><td>Bakso</td><td>Rp15.000</td></tr>",
    "  </tbody>",
    "</table>",
  ], {
    title: "Susun tabelnya",
    prompt: "Urutkan baris-baris ini menjadi tabel yang benar: judul tabel, kepala, lalu badan.",
    hint: "`<caption>` tepat setelah `<table>` dibuka. Kepala (`thead`) sebelum badan (`tbody`).",
    explain: "Urutannya: buka `table`, `caption`, `thead` berisi baris judul, `tbody` berisi data, tutup `table`.",
  }, {
    title: "Build the table",
    prompt: "Put these lines in order to make a correct table: table title, head, then body.",
    hint: "`<caption>` comes right after `<table>` opens. The head (`thead`) comes before the body (`tbody`).",
    explain: "The order: open `table`, `caption`, `thead` with the header row, `tbody` with the data, close `table`.",
  }),
  challenge("html-tabel-03", "html", {
    starter: "<!-- Tabel jadwal: caption, thead (2 judul), tbody (2 baris) -->\n",
    solution: "<table>\n  <caption>Jadwal Les</caption>\n  <thead>\n    <tr><th>Hari</th><th>Les</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Senin</td><td>Renang</td></tr>\n    <tr><td>Kamis</td><td>Piano</td></tr>\n  </tbody>\n</table>\n",
    checks: [{ dom: { selector: "table > caption", exists: true } }, { dom: { selector: "thead th", count: 2 } }, { dom: { selector: "tbody tr", count: 2 } }],
  }, {
    title: "Jadwal les",
    prompt: "Buat tabel dengan `<caption>`, `<thead>` berisi satu baris dengan dua `<th>` (misalnya Hari dan Les), dan `<tbody>` berisi dua baris data.",
    hint: "Setiap baris dibungkus `<tr>`. Judul kolom memakai `<th>`, data memakai `<td>`.",
    explain: "Tabel yang lengkap punya judul, kepala dengan sel `th`, dan badan dengan baris data.",
    tests: ["Ada <caption> di dalam <table>", "Ada 2 <th> di <thead>", "Ada 2 baris di <tbody>"],
  }, {
    title: "Lesson schedule",
    prompt: "Make a table with a `<caption>`, a `<thead>` holding one row of two `<th>`s (say Day and Lesson), and a `<tbody>` with two data rows.",
    hint: "Every row is wrapped in `<tr>`. Column titles use `<th>`, data uses `<td>`.",
    explain: "A complete table has a title, a head with `th` cells, and a body of data rows.",
    tests: ["A <caption> inside <table>", "2 <th>s in <thead>", "2 rows in <tbody>"],
  }),

  quiz("html-span-01", 1, {
    title: "Berapa td di baris itu?",
    prompt: "Tabelmu punya 4 kolom. Baris \"Istirahat\" berisi satu sel jam, lalu satu sel `colspan=\"3\"`. Berapa `<td>` yang ditulis di baris itu?",
    hint: "Sel dengan colspan 3 memakan jatah tiga kolom.",
    options: [
      ["1", "Masih ada sel jam di kolom pertama."],
      ["2", "Betul. 1 (jam) + 3 (colspan) = 4 kolom, tapi yang ditulis hanya dua `<td>`."],
      ["3", "Itu jumlah kolom yang dimakan sel gabungan, bukan jumlah `<td>`."],
      ["4", "Kalau ditulis empat, barisnya jadi selebar 6 kolom dan menjorok keluar."],
    ],
  }, {
    title: "How many tds in that row?",
    prompt: "Your table has 4 columns. The \"Break\" row has one time cell, then one cell with `colspan=\"3\"`. How many `<td>`s are written in that row?",
    hint: "A colspan-3 cell uses up three columns.",
    options: [
      ["1", "There's still the time cell in the first column."],
      ["2", "Right. 1 (time) + 3 (colspan) = 4 columns, but only two `<td>`s are written."],
      ["3", "That's how many columns the merged cell covers, not the number of `<td>`s."],
      ["4", "Writing four makes the row 6 columns wide, sticking out."],
    ],
  }),
  blank("html-span-02", "<tr>\n  <td>09.00</td>\n  <td [[0]]=\"3\">Istirahat</td>\n</tr>\n<tr>\n  <td [[1]]=\"2\">7A</td>\n  <td>Rani</td>\n</tr>\n<tr>\n  <td>Budi</td>\n</tr>", [["colspan"], ["rowspan"]], {
    title: "Melebar dan memanjang",
    prompt: "Buat sel \"Istirahat\" selebar 3 kolom, dan sel \"7A\" setinggi 2 baris.",
    hint: "col = kolom (ke samping), row = baris (ke bawah). Keduanya diakhiri span.",
    explain: "`colspan` melebarkan sel ke samping, `rowspan` memanjangkan sel ke bawah. Karena itu baris Budi tidak perlu sel kelas lagi.",
  }, {
    title: "Wider and taller",
    prompt: "Make the \"Istirahat\" (break) cell 3 columns wide, and the \"7A\" cell 2 rows tall.",
    hint: "col = column (sideways), row = row (downward). Both end in span.",
    explain: "`colspan` widens a cell sideways, `rowspan` stretches it down. That's why Budi's row needs no class cell.",
  }),
  challenge("html-span-03", "html", {
    starter: "<table border=\"1\">\n  <tr>\n    <th>Jam</th>\n    <th>Senin</th>\n    <th>Selasa</th>\n  </tr>\n  <!-- baris 07.00: Upacara untuk kedua hari (satu sel lebar) -->\n  <!-- baris 08.00 dan 09.00: sel Matematika setinggi 2 baris di kolom Senin -->\n</table>\n",
    solution: "<table border=\"1\">\n  <tr>\n    <th>Jam</th>\n    <th>Senin</th>\n    <th>Selasa</th>\n  </tr>\n  <tr>\n    <td>07.00</td>\n    <td colspan=\"2\">Upacara</td>\n  </tr>\n  <tr>\n    <td>08.00</td>\n    <td rowspan=\"2\">Matematika</td>\n    <td>IPA</td>\n  </tr>\n  <tr>\n    <td>09.00</td>\n    <td>IPS</td>\n  </tr>\n</table>\n",
    checks: [{ dom: { selector: "td[colspan=\"2\"]", text: "Upacara" } }, { dom: { selector: "td[rowspan=\"2\"]", text: "Matematika" } }, { dom: { selector: "tr", count: 4 } }],
  }, {
    title: "Jadwal dengan sel gabungan",
    prompt: "Tambahkan tiga baris: jam 07.00 dengan satu sel \"Upacara\" selebar 2 kolom; jam 08.00 dengan sel \"Matematika\" setinggi 2 baris lalu \"IPA\"; jam 09.00 dengan \"IPS\" saja.",
    hint: "Di baris 09.00, kolom Senin sudah diisi sel Matematika dari atas, jadi cukup dua `<td>`: jam dan IPS.",
    explain: "`colspan=\"2\"` mengisi dua kolom hari, dan `rowspan=\"2\"` membuat Matematika turun ke baris berikutnya.",
    tests: ["Ada sel Upacara dengan colspan=\"2\"", "Ada sel Matematika dengan rowspan=\"2\"", "Tabel punya 4 baris"],
  }, {
    title: "A schedule with merged cells",
    prompt: "Add three rows: 07.00 with one \"Upacara\" (assembly) cell 2 columns wide; 08.00 with a \"Matematika\" cell 2 rows tall then \"IPA\"; 09.00 with just \"IPS\". Keep the Indonesian subject names.",
    hint: "In the 09.00 row, Monday is already filled by the Matematika cell from above, so two `<td>`s are enough: the time and IPS.",
    explain: "`colspan=\"2\"` fills both day columns, and `rowspan=\"2\"` stretches Matematika into the next row.",
    tests: ["An Upacara cell with colspan=\"2\"", "A Matematika cell with rowspan=\"2\"", "The table has 4 rows"],
  }),

  // 05 Struktur dan Semantic
  quiz("html-block-01", 2, {
    title: "Cari yang inline",
    prompt: "Elemen mana yang secara bawaan bersifat **inline**, mengalir di dalam kalimat?",
    hint: "Elemen inline selebar isinya dan tidak memaksa pindah baris.",
    options: [
      ["`<p>`", "Paragraf adalah block: selalu mulai di baris baru."],
      ["`<h2>`", "Heading adalah block dan membentang selebar wadahnya."],
      ["`<a>`", "Betul. Link mengalir di tengah kalimat, selebar teksnya saja."],
      ["`<ul>`", "Daftar adalah block."],
    ],
  }, {
    title: "Find the inline one",
    prompt: "Which element is **inline** by default, flowing inside a sentence?",
    hint: "Inline elements are as wide as their content and don't force a new line.",
    options: [
      ["`<p>`", "Paragraphs are block: they always start on a new line."],
      ["`<h2>`", "Headings are block and stretch the full width."],
      ["`<a>`", "Right. Links flow in the middle of a sentence, as wide as their text."],
      ["`<ul>`", "Lists are block."],
    ],
  }),
  quiz("html-block-02", 3, {
    title: "Mana yang valid?",
    prompt: "Pilih kode yang susunannya benar.",
    hint: "`<p>` tidak boleh berisi elemen block.",
    options: [
      ["`<p>Menu:<ul><li>Soto</li></ul></p>`", "`<ul>` adalah block, tidak boleh di dalam `<p>`. Browser menutup paragrafnya lebih awal."],
      ["`<strong><div>Promo</div></strong>`", "Elemen inline sebaiknya tidak membungkus block seperti `<div>`."],
      ["`<p><h2>Judul</h2></p>`", "Heading adalah block, tidak boleh di dalam paragraf."],
      ["`<div><p>Halo <em>kamu</em></p></div>`", "Betul. Block berisi block, block berisi inline, dan inline berisi teks."],
    ],
  }, {
    title: "Which is valid?",
    prompt: "Pick the code that's nested correctly.",
    hint: "`<p>` can't contain block elements.",
    options: [
      ["`<p>Menu:<ul><li>Soup</li></ul></p>`", "`<ul>` is block and can't go inside `<p>`. The browser closes the paragraph early."],
      ["`<strong><div>Sale</div></strong>`", "Inline elements shouldn't wrap block ones like `<div>`."],
      ["`<p><h2>Title</h2></p>`", "Headings are block and can't sit inside a paragraph."],
      ["`<div><p>Hi <em>you</em></p></div>`", "Right. Block holds block, block holds inline, and inline holds text."],
    ],
  }),
  blank("html-block-03", "<style>\n  li { display: [[0]]; }\n  a { display: [[1]]; }\n</style>", [["inline"], ["block"]], {
    title: "Tukar sifat dengan CSS",
    prompt: "Buat butir daftar berjajar ke samping di dalam baris, dan buat link membentang selebar wadahnya.",
    hint: "Dua sifat yang kamu pelajari di materi ini.",
    explain: "`display: inline` membuat `<li>` mengalir dalam satu baris, dan `display: block` membuat `<a>` selebar wadahnya. Maknanya tetap sama.",
  }, {
    title: "Swap behavior with CSS",
    prompt: "Make the list items sit side by side in a line, and make the link stretch to its container's width.",
    hint: "The two behaviors from this lesson.",
    explain: "`display: inline` makes `<li>` flow in one line, and `display: block` makes `<a>` as wide as its container. Their meaning doesn't change.",
  }),

  quiz("html-div-01", 0, {
    title: "class atau id?",
    prompt: "Ada 12 kartu produk yang semuanya harus punya bingkai dan jarak yang sama. Nama apa yang kamu berikan ke kartu-kartu itu?",
    hint: "Satu jenis nama boleh dipakai berulang, satu lagi harus unik.",
    options: [
      ["`class=\"kartu\"` di setiap kartu", "Betul. class seperti seragam: boleh dipakai banyak elemen sekaligus."],
      ["`id=\"kartu\"` di setiap kartu", "id harus unik. Dua belas elemen dengan id sama tidak valid."],
      ["`id=\"kartu1\"` sampai `id=\"kartu12\"`", "Bisa, tapi CSS-mu jadi harus menulis 12 aturan. class jauh lebih praktis."],
      ["Tidak perlu nama, pakai `style` di setiap kartu", "Mengubah gaya nanti berarti mengedit 12 tempat."],
    ],
  }, {
    title: "class or id?",
    prompt: "There are 12 product cards that all need the same border and spacing. What name do you give them?",
    hint: "One kind of name can repeat; the other must be unique.",
    options: [
      ["`class=\"card\"` on every card", "Right. A class is like a uniform: many elements can wear it."],
      ["`id=\"card\"` on every card", "ids must be unique. Twelve elements with the same id isn't valid."],
      ["`id=\"card1\"` through `id=\"card12\"`", "Possible, but your CSS needs 12 rules. A class is far easier."],
      ["No name, just `style` on each card", "Changing the look later means editing 12 places."],
    ],
  }),
  blank("html-div-02", "<style>\n  .kartu { padding: 12px; }\n  [[2]]keranjang { color: white; }\n</style>\n\n<div id=\"keranjang\">0 barang</div>\n<div [[0]]=\"kartu promo\">\n  <p>Harga: <[[1]]>Rp25.000</span></p>\n</div>", [["class"], ["span"], ["#"]], {
    title: "Nama dan wadah",
    prompt: "Beri kartu dua class sekaligus, bungkus harga dengan wadah inline, dan pilih elemen `keranjang` di CSS lewat id-nya.",
    hint: "Lihat tag penutup harga. Di CSS, class memakai titik, id memakai simbol lain.",
    explain: "`class=\"kartu promo\"` berarti dua class. `<span>` adalah wadah inline. Di CSS, id ditulis dengan `#`.",
  }, {
    title: "Names and wrappers",
    prompt: "Give the card two classes at once, wrap the price in an inline wrapper, and select the `keranjang` (cart) element in CSS by its id.",
    hint: "Check the price's closing tag. In CSS, classes use a dot and ids use another symbol.",
    explain: "`class=\"kartu promo\"` means two classes. `<span>` is the inline wrapper. In CSS, ids are written with `#`.",
  }),
  challenge("html-div-03", "html", {
    starter: "<style>\n  .kartu { border: 3px solid #333; padding: 12px; margin: 8px 0; }\n  .promo { background: #fff3b0; }\n  #keranjang { background: #333; color: white; padding: 8px; }\n</style>\n\n<!-- 1 elemen dengan id keranjang, lalu 2 kartu (yang kedua juga promo) -->\n",
    solution: "<style>\n  .kartu { border: 3px solid #333; padding: 12px; margin: 8px 0; }\n  .promo { background: #fff3b0; }\n  #keranjang { background: #333; color: white; padding: 8px; }\n</style>\n\n<div id=\"keranjang\">Keranjang: 0 barang</div>\n<div class=\"kartu\"><h3>Kue Lapis</h3></div>\n<div class=\"kartu promo\"><h3>Bolu Pandan</h3></div>\n",
    checks: [{ dom: { selector: "#keranjang", exists: true } }, { dom: { selector: ".kartu", count: 2 } }, { dom: { selector: ".kartu.promo", count: 1 } }],
  }, {
    title: "Kartu dan keranjang",
    prompt: "CSS-nya sudah siap. Buat satu `<div>` dengan `id=\"keranjang\"`, lalu dua `<div>` dengan class `kartu`. Kartu kedua juga punya class `promo`.",
    hint: "Dua class ditulis dalam satu atribut, dipisah spasi: `class=\"kartu promo\"`.",
    explain: "id untuk elemen unik, class untuk gaya yang dipakai bersama, dan satu elemen boleh punya beberapa class.",
    tests: ["Ada elemen #keranjang", "Ada 2 elemen .kartu", "Satu kartu juga punya class promo"],
  }, {
    title: "Cards and a cart",
    prompt: "The CSS is ready. Make one `<div>` with `id=\"keranjang\"` (cart), then two `<div>`s with the class `kartu` (card). The second card also has the class `promo`.",
    hint: "Two classes go in one attribute, separated by a space: `class=\"kartu promo\"`.",
    explain: "ids are for unique elements, classes for shared styles, and one element can have several classes.",
    tests: ["There is a #keranjang element", "There are 2 .kartu elements", "One card also has the promo class"],
  }),

  quiz("html-semantic-01", 1, {
    title: "Wadah untuk postingan blog",
    prompt: "Kamu menampilkan satu postingan blog lengkap: judul, tanggal, dan isinya. Postingan itu bisa dibagikan sendirian ke media sosial. Elemen apa yang tepat?",
    hint: "Tes: apakah ia masih masuk akal kalau dipindah sendirian ke website lain?",
    options: [
      ["`<section>`", "`<section>` untuk bagian bertema di dalam halaman yang tidak berdiri sendiri."],
      ["`<article>`", "Betul. Isi yang bisa berdiri sendiri, seperti postingan, berita, atau kartu produk, memakai `<article>`."],
      ["`<aside>`", "`<aside>` untuk isi sampingan, bukan isi utama."],
      ["`<div>`", "`<div>` tidak punya makna. Ada elemen yang lebih cocok."],
    ],
  }, {
    title: "A home for a blog post",
    prompt: "You show one complete blog post: title, date and content. It could be shared on its own to social media. Which element fits?",
    hint: "Test: does it still make sense moved alone to another website?",
    options: [
      ["`<section>`", "`<section>` is a themed part of a page that doesn't stand alone."],
      ["`<article>`", "Right. Self-contained content, like a post, a news story or a product card, uses `<article>`."],
      ["`<aside>`", "`<aside>` is for side content, not the main content."],
      ["`<div>`", "`<div>` has no meaning. There's a better fit."],
    ],
  }),
  blank("html-semantic-02", "<header>\n  <[[0]]>\n    <a href=\"/\">Beranda</a>\n    <a href=\"/resep\">Resep</a>\n  </nav>\n</header>\n<[[1]]>\n  <article>...</article>\n  <[[2]]>Baca juga: Resep Rawon</aside>\n</main>\n<footer>© 2026 Rani</footer>", [["nav"], ["main"], ["aside"]], {
    title: "Beri label pada kardus",
    prompt: "Lengkapi elemen semantic untuk navigasi, isi utama halaman, dan kotak \"Baca juga\" di samping artikel.",
    hint: "Lihat tag penutup masing-masing untuk petunjuk.",
    explain: "`<nav>` untuk menu utama, `<main>` untuk isi utama (satu per halaman), dan `<aside>` untuk isi sampingan.",
  }, {
    title: "Label the boxes",
    prompt: "Fill in the semantic elements for the navigation, the page's main content, and the \"Read also\" box beside the article.",
    hint: "Each closing tag is a clue.",
    explain: "`<nav>` for the main menu, `<main>` for the main content (one per page), and `<aside>` for side content.",
  }),
  quiz("html-semantic-03", 2, {
    title: "Berapa main?",
    prompt: "Sebuah halaman punya header, dua artikel, sidebar, dan footer. Berapa elemen `<main>` yang sebaiknya ada?",
    hint: "`<main>` menandai isi utama seluruh halaman.",
    options: [
      ["Dua, satu untuk setiap artikel", "Artikel memakai `<article>`. Keduanya bisa ada di dalam satu `<main>`."],
      ["Empat, satu untuk setiap bagian", "Header, sidebar, dan footer justru tidak termasuk `<main>`."],
      ["Satu, membungkus isi utama halaman", "Betul. Hanya satu `<main>` per halaman, dan di dalamnya ada kedua artikel."],
      ["Tidak perlu, `<body>` sudah cukup", "`<main>` membantu pembaca layar langsung melompat ke isi utama."],
    ],
  }, {
    title: "How many mains?",
    prompt: "A page has a header, two articles, a sidebar and a footer. How many `<main>` elements should it have?",
    hint: "`<main>` marks the main content of the whole page.",
    options: [
      ["Two, one per article", "Articles use `<article>`. Both can live inside one `<main>`."],
      ["Four, one per section", "The header, sidebar and footer aren't part of `<main>` at all."],
      ["One, wrapping the page's main content", "Right. One `<main>` per page, with both articles inside."],
      ["None, `<body>` is enough", "`<main>` lets screen readers jump straight to the main content."],
    ],
  }),

  quiz("html-layout-01", 0, {
    title: "Di mana h1-nya?",
    prompt: "Di halaman resep Pisang Goreng, kenapa nama situs \"Dapur Rani\" di header memakai `<p>`, bukan `<h1>`?",
    hint: "Satu halaman hanya punya satu h1. Apa isi terpenting halaman ini?",
    options: [
      ["Karena `<h1>` dipakai untuk judul resep, isi terpenting halaman ini", "Betul. Setiap halaman resep punya judul berbeda, dan itulah yang paling penting bagi pembaca dan Google."],
      ["Karena `<h1>` tidak boleh ada di dalam `<header>`", "Boleh, kok. Tapi di halaman ini, h1 lebih tepat untuk judul resep."],
      ["Karena `<p>` lebih besar dari `<h1>`", "Ukuran diatur CSS, bukan alasan memilih elemen."],
      ["Karena nama situs tidak boleh tebal", "`<strong>` di dalam `<p>` justru membuatnya tebal."],
    ],
  }, {
    title: "Where's the h1?",
    prompt: "On the Fried Banana recipe page, why does the site name \"Dapur Rani\" in the header use `<p>` instead of `<h1>`?",
    hint: "A page has only one h1. What's the most important content here?",
    options: [
      ["Because `<h1>` is used for the recipe title, the page's key content", "Right. Every recipe page has a different title, and that's what matters most to readers and Google."],
      ["Because `<h1>` isn't allowed in `<header>`", "It is allowed. But on this page the h1 suits the recipe title better."],
      ["Because `<p>` is bigger than `<h1>`", "Size comes from CSS; it's no reason to pick an element."],
      ["Because site names can't be bold", "The `<strong>` inside the `<p>` makes it bold anyway."],
    ],
  }),
  arrange("html-layout-02", [
    "<header>",
    "  <nav><a href=\"#\">Beranda</a></nav>",
    "</header>",
    "<main>",
    "  <article><h1>Pisang Goreng</h1></article>",
    "</main>",
    "<footer>© 2026 Dapur Rani</footer>",
  ], {
    title: "Susun kerangka halaman",
    prompt: "Urutkan baris-baris ini menjadi kerangka halaman dari atas ke bawah.",
    hint: "Kepala di atas, kaki di bawah. Navigasi ada di dalam header, artikel di dalam main.",
    explain: "Halaman disusun dari atas: `header` (dengan `nav`), lalu `main` (dengan `article`), lalu `footer`.",
  }, {
    title: "Build the page skeleton",
    prompt: "Put these lines in order to make a page skeleton from top to bottom.",
    hint: "Head on top, foot at the bottom. Navigation lives in the header, the article in main.",
    explain: "A page runs top to bottom: `header` (with `nav`), then `main` (with `article`), then `footer`.",
  }),
  challenge("html-layout-03", "html", {
    starter: "<!-- Buat kerangka halaman: header berisi nav, main berisi article dengan h1, lalu footer -->\n",
    solution: "<header>\n  <nav><a href=\"#\">Beranda</a> <a href=\"#\">Resep</a></nav>\n</header>\n<main>\n  <article>\n    <h1>Es Teh Manis</h1>\n    <p>Segar dan mudah dibuat.</p>\n  </article>\n</main>\n<footer>\n  <p>© 2026 Dapur Rani</p>\n</footer>\n",
    checks: [{ dom: { selector: "header nav a", exists: true } }, { dom: { selector: "main", count: 1 } }, { dom: { selector: "main article h1", count: 1 } }, { dom: { selector: "body > footer", exists: true } }],
  }, {
    title: "Halaman resepmu sendiri",
    prompt: "Buat kerangka halaman: `<header>` berisi `<nav>` dengan minimal satu link, satu `<main>` berisi `<article>` dengan `<h1>` judul resepmu, lalu `<footer>`.",
    hint: "Ikuti urutan dari Langkah 2 di materi, lalu isi bagian-bagiannya.",
    explain: "Kerangka semantic yang rapi: header dengan navigasi, satu main berisi artikel, dan footer di bawah.",
    tests: ["Ada link di dalam <nav> di <header>", "Ada tepat satu <main>", "Ada <h1> di dalam <article> di <main>", "Ada <footer>"],
  }, {
    title: "Your own recipe page",
    prompt: "Build a page skeleton: a `<header>` holding a `<nav>` with at least one link, one `<main>` holding an `<article>` with an `<h1>` for your recipe title, then a `<footer>`.",
    hint: "Follow the order from Step 2 of the lesson, then fill in the parts.",
    explain: "A tidy semantic skeleton: a header with navigation, one main holding the article, and a footer below.",
    tests: ["A link inside <nav> in <header>", "Exactly one <main>", "An <h1> inside an <article> in <main>", "A <footer>"],
  }),

  // 06 Form
  quiz("html-form-01", 1, {
    title: "Data yang hilang",
    prompt: "Form punya kolom `<input type=\"text\" id=\"hobi\">` tanpa atribut `name`. Saat form dikirim, apa yang terjadi pada isian hobi?",
    hint: "Ingat kotak hijau di materi: kolom mana yang tidak muncul?",
    options: [
      ["Terkirim dengan nama `hobi`, diambil dari id", "id tidak dipakai sebagai nama data. Itu tugas name."],
      ["Tidak ikut terkirim sama sekali", "Betul. Browser hanya mengirim kolom yang punya `name`."],
      ["Form gagal dikirim dan muncul error", "Form tetap terkirim, hanya kolom itu yang tertinggal."],
      ["Terkirim dengan nama kosong", "Kolom tanpa name dilewati sepenuhnya."],
    ],
  }, {
    title: "Missing data",
    prompt: "A form has `<input type=\"text\" id=\"hobby\">` with no `name`. When the form is submitted, what happens to the hobby value?",
    hint: "Remember the green box in the lesson: which field didn't show up?",
    options: [
      ["It's sent as `hobby`, taken from the id", "The id isn't used as the data name. That's name's job."],
      ["It isn't sent at all", "Right. Browsers only send fields that have a `name`."],
      ["The form fails with an error", "The form still submits; only that field is left behind."],
      ["It's sent with an empty name", "Fields without a name are skipped entirely."],
    ],
  }),
  blank("html-form-02", "<label [[0]]=\"telepon\">Nomor HP</label>\n<input type=\"tel\" [[1]]=\"telepon\" [[2]]=\"no_hp\">", [["for"], ["id"], ["name"]], {
    title: "Sambungkan label",
    prompt: "Hubungkan label ke kolomnya, lalu beri kolom itu nama data `no_hp` untuk dikirim ke server.",
    hint: "Label menunjuk ke id kolom. Nama data yang dikirim memakai atribut lain.",
    explain: "`for` di label harus sama dengan `id` di input. `name` adalah nama data yang dikirim, jadi nilainya boleh berbeda dari id.",
  }, {
    title: "Connect the label",
    prompt: "Connect the label to its field, then give the field the data name `no_hp` to send to the server.",
    hint: "The label points at the field's id. The data name uses a different attribute.",
    explain: "`for` on the label must match the input's `id`. `name` is the name of the data sent, so it can differ from the id.",
  }),
  challenge("html-form-03", "html", {
    starter: "<!-- Form login: method post, email dengan label, password, tombol submit -->\n",
    solution: "<form action=\"/login\" method=\"post\">\n  <p>\n    <label for=\"email\">Email</label>\n    <input type=\"email\" id=\"email\" name=\"email\">\n  </p>\n  <p>\n    <label for=\"password\">Password</label>\n    <input type=\"password\" id=\"password\" name=\"password\">\n  </p>\n  <button type=\"submit\">Masuk</button>\n</form>\n",
    checks: [{ dom: { selector: "form", attr: { method: "post" } } }, { dom: { selector: "label[for=\"email\"]", exists: true } }, { dom: { selector: "input#email[type=\"email\"][name]", exists: true } }, { dom: { selector: "input[type=\"password\"][name]", exists: true } }, { dom: { selector: "form button[type=\"submit\"]", exists: true } }],
  }, {
    title: "Form login",
    prompt: "Buat `<form>` dengan `method=\"post\"`. Isinya: `<label for=\"email\">` dan `<input type=\"email\" id=\"email\">` yang punya `name`, kolom password yang punya `name`, dan `<button type=\"submit\">`.",
    hint: "Password selalu dikirim dengan post. Pasangkan `for` label dengan `id` kolom.",
    explain: "Form login yang benar memakai post, setiap kolom punya label dan name, dan tombolnya bertipe submit.",
    tests: ["Form memakai method=\"post\"", "Ada <label for=\"email\">", "Ada input email dengan id email dan name", "Ada input password dengan name", "Ada tombol submit"],
  }, {
    title: "Login form",
    prompt: "Build a `<form>` with `method=\"post\"`. Inside: a `<label for=\"email\">` and an `<input type=\"email\" id=\"email\">` with a `name`, a password field with a `name`, and a `<button type=\"submit\">`.",
    hint: "Passwords are always sent with post. Match the label's `for` to the field's `id`.",
    explain: "A proper login form uses post, every field has a label and a name, and the button is a submit button.",
    tests: ["The form uses method=\"post\"", "There's a <label for=\"email\">", "An email input with id email and a name", "A password input with a name", "A submit button"],
  }),

  quiz("html-input-01", 2, {
    title: "Keyboard angka di HP",
    prompt: "Kamu ingin keyboard angka langsung muncul di HP saat pengguna mengisi nomor telepon. `type` apa yang dipakai?",
    hint: "Ada type khusus untuk telepon.",
    options: [
      ["`text`", "Keyboard huruf yang muncul, pengguna harus pindah sendiri ke angka."],
      ["`number`", "number untuk jumlah yang bisa dihitung. Nomor telepon bisa diawali 0 dan tidak dihitung."],
      ["`tel`", "Betul. `type=\"tel\"` memunculkan keyboard telepon di HP."],
      ["`range`", "range adalah slider, bukan untuk mengetik nomor."],
    ],
  }, {
    title: "A number keypad on phones",
    prompt: "You want the number keypad to appear on phones when users enter a phone number. Which `type` do you use?",
    hint: "There's a type made for phones.",
    options: [
      ["`text`", "A letter keyboard appears; users must switch to numbers themselves."],
      ["`number`", "number is for countable amounts. Phone numbers can start with 0 and aren't counted."],
      ["`tel`", "Right. `type=\"tel\"` brings up the phone keypad."],
      ["`range`", "range is a slider, not for typing numbers."],
    ],
  }),
  blank("html-input-02", "<label>Level pedas <input type=\"[[0]]\" name=\"pedas\" min=\"0\" max=\"5\"></label>\n<label>Foto <input type=\"[[1]]\" name=\"foto\" [[2]]=\"image/*\"></label>", [["range"], ["file"], ["accept"]], {
    title: "Slider dan unggah foto",
    prompt: "Jadikan kolom pertama sebuah slider, kolom kedua pemilih file, dan batasi file yang boleh dipilih hanya gambar.",
    hint: "Slider namanya \"rentang\" dalam bahasa Inggris. Atribut pembatas jenis file artinya \"menerima\".",
    explain: "`type=\"range\"` membuat slider, `type=\"file\"` membuka pemilih file, dan `accept=\"image/*\"` hanya menerima gambar.",
  }, {
    title: "Slider and photo upload",
    prompt: "Make the first field a slider, the second a file picker, and limit the picker to images only.",
    hint: "A slider picks from a range. The attribute that limits file types means \"accept\".",
    explain: "`type=\"range\"` makes a slider, `type=\"file\"` opens a file picker, and `accept=\"image/*\"` only accepts images.",
  }),
  challenge("html-input-03", "html", {
    starter: "<form>\n  <!-- email, tanggal lahir, warna favorit, dan jumlah tiket 1-10 -->\n</form>\n",
    solution: "<form>\n  <p><label>Email <input type=\"email\" name=\"email\"></label></p>\n  <p><label>Tanggal lahir <input type=\"date\" name=\"lahir\"></label></p>\n  <p><label>Warna favorit <input type=\"color\" name=\"warna\"></label></p>\n  <p><label>Jumlah tiket <input type=\"number\" name=\"tiket\" min=\"1\" max=\"10\"></label></p>\n</form>\n",
    checks: [{ dom: { selector: "input[type=\"email\"][name]", exists: true } }, { dom: { selector: "input[type=\"date\"][name]", exists: true } }, { dom: { selector: "input[type=\"color\"][name]", exists: true } }, { dom: { selector: "input[type=\"number\"][min=\"1\"][max=\"10\"][name]", exists: true } }],
  }, {
    title: "Form pemesanan tiket",
    prompt: "Di dalam form, buat empat kolom berlabel, masing-masing dengan `name`: email, tanggal lahir (`date`), warna favorit (`color`), dan jumlah tiket (`number`) dengan batas 1 sampai 10.",
    hint: "Batas angka memakai `min` dan `max`. Bungkus setiap kolom dengan `<label>`.",
    explain: "Setiap jenis data punya `type` yang pas, sehingga browser memberi kontrol dan pengecekan yang tepat.",
    tests: ["Ada input email dengan name", "Ada input date dengan name", "Ada input color dengan name", "Ada input number min 1 max 10 dengan name"],
  }, {
    title: "Ticket order form",
    prompt: "Inside the form, make four labelled fields, each with a `name`: email, date of birth (`date`), favorite color (`color`), and ticket count (`number`) limited to 1 through 10.",
    hint: "Number limits use `min` and `max`. Wrap each field in a `<label>`.",
    explain: "Each kind of data has a fitting `type`, so the browser gives the right control and checks.",
    tests: ["An email input with a name", "A date input with a name", "A color input with a name", "A number input min 1 max 10 with a name"],
  }),

  quiz("html-pilihan-01", 3, {
    title: "Radio yang semuanya bisa dipilih",
    prompt: "Kamu membuat tiga radio untuk ukuran S, M, L. Anehnya, ketiganya bisa terpilih bersamaan. Apa yang salah?",
    hint: "Apa yang membuat radio tahu bahwa mereka satu kelompok?",
    options: [
      ["Lupa atribut checked", "checked hanya memilih sejak awal, tidak mengatur kelompok."],
      ["Seharusnya pakai checkbox", "Checkbox justru boleh pilih banyak. Untuk pilih satu, radio sudah benar."],
      ["value-nya sama semua", "value yang sama membuat data tidak bisa dibedakan, tapi bukan penyebab ini."],
      ["Ketiganya punya name yang berbeda", "Betul. Radio sekelompok harus punya `name` yang sama supaya saling melepas."],
    ],
  }, {
    title: "Radios that all stay selected",
    prompt: "You made three radios for sizes S, M, L. Strangely, all three can be selected at once. What's wrong?",
    hint: "What tells radios they belong to one group?",
    options: [
      ["The checked attribute is missing", "checked only preselects; it doesn't form a group."],
      ["They should be checkboxes", "Checkboxes allow many. For pick-one, radios are right."],
      ["Their values are all the same", "Identical values make the data ambiguous, but that's not the cause here."],
      ["Each has a different name", "Right. Radios in one group must share the same `name` to deselect each other."],
    ],
  }),
  blank("html-pilihan-02", "<select [[0]]=\"kota\">\n  <[[1]] value=\"bdg\">Bandung</option>\n  <option value=\"jog\">Yogyakarta</option>\n</select>\n<textarea name=\"pesan\" rows=\"3\">Tolong cepat, ya</[[2]]>", [["name"], ["option"], ["textarea"]], {
    title: "Daftar turun dan teks panjang",
    prompt: "Beri nama data pada select, lengkapi pilihan pertamanya, lalu tutup kolom teks panjang.",
    hint: "Nama data selalu memakai atribut yang sama. Lihat tag penutup pilihan kedua. Kolom teks panjang punya tag penutup.",
    explain: "`name` ditulis di `<select>`, setiap pilihan adalah `<option>`, dan `<textarea>` punya tag penutup dengan isi awal di antaranya.",
  }, {
    title: "Dropdowns and long text",
    prompt: "Give the select a data name, complete its first option, then close the long-text field.",
    hint: "The data name always uses the same attribute. Look at the second option's closing tag. The long-text field has a closing tag.",
    explain: "`name` goes on `<select>`, each choice is an `<option>`, and `<textarea>` has a closing tag with its starting text in between.",
  }),
  challenge("html-pilihan-03", "html", {
    starter: "<form>\n  <!-- fieldset dengan legend \"Metode pembayaran\" dan 3 radio -->\n\n  <!-- textarea untuk catatan -->\n</form>\n",
    solution: "<form>\n  <fieldset>\n    <legend>Metode pembayaran</legend>\n    <label><input type=\"radio\" name=\"bayar\" value=\"transfer\"> Transfer</label>\n    <label><input type=\"radio\" name=\"bayar\" value=\"ewallet\"> Dompet digital</label>\n    <label><input type=\"radio\" name=\"bayar\" value=\"cod\"> Bayar di tempat</label>\n  </fieldset>\n  <label for=\"catatan\">Catatan</label>\n  <textarea id=\"catatan\" name=\"catatan\"></textarea>\n</form>\n",
    checks: [{ dom: { selector: "fieldset > legend", exists: true } }, { dom: { selector: "fieldset input[type=\"radio\"][name=\"bayar\"]", count: 3 } }, { dom: { selector: "input[type=\"radio\"]:not([value])", exists: false } }, { dom: { selector: "textarea[name]", exists: true } }],
  }, {
    title: "Checkout mini",
    prompt: "Buat `<fieldset>` dengan `<legend>` \"Metode pembayaran\" dan tiga radio ber-`name=\"bayar\"`, masing-masing dengan `value` sendiri. Di bawahnya, tambahkan `<textarea>` yang punya `name`.",
    hint: "Ketiga radio memakai name yang sama, tapi value-nya berbeda.",
    explain: "fieldset dan legend memberi judul kelompok, name yang sama menyatukan radio, dan value menentukan data yang dikirim.",
    tests: ["Ada <legend> di dalam <fieldset>", "Ada 3 radio name=\"bayar\" di fieldset", "Setiap radio punya value", "Ada <textarea> dengan name"],
  }, {
    title: "Mini checkout",
    prompt: "Make a `<fieldset>` with a `<legend>` \"Payment method\" and three radios with `name=\"bayar\"`, each with its own `value`. Below it, add a `<textarea>` with a `name`.",
    hint: "All three radios share the name, but their values differ.",
    explain: "fieldset and legend title the group, a shared name links the radios, and value decides the data sent.",
    tests: ["A <legend> inside <fieldset>", "3 radios with name=\"bayar\" in the fieldset", "Every radio has a value", "A <textarea> with a name"],
  }),

  quiz("html-validasi-01", 0, {
    title: "Cukupkah validasi HTML?",
    prompt: "Form pendaftaranmu sudah memakai `required`, `minlength`, dan `pattern`. Apakah server masih perlu memeriksa datanya lagi?",
    hint: "Siapa yang mengendalikan browser?",
    options: [
      ["Ya, karena validasi di browser bisa dilewati", "Betul. Pengguna bisa menghapus atribut lewat DevTools atau mengirim data tanpa form. Server wajib memeriksa ulang."],
      ["Tidak, browser sudah menolak data yang salah", "Browser hanya menolak di form yang tidak diutak-atik."],
      ["Tidak, kecuali pakai method get", "Method tidak mengubah apa pun soal ini."],
      ["Hanya kalau form punya password", "Semua data dari luar harus diperiksa, bukan hanya password."],
    ],
  }, {
    title: "Is HTML validation enough?",
    prompt: "Your sign-up form already uses `required`, `minlength` and `pattern`. Does the server still need to check the data?",
    hint: "Who controls the browser?",
    options: [
      ["Yes, because browser validation can be bypassed", "Right. Users can remove attributes in DevTools or send data without the form. The server must check again."],
      ["No, the browser already rejects bad data", "Only in a form nobody tampered with."],
      ["No, unless the method is get", "The method changes nothing here."],
      ["Only if the form has a password", "All outside data must be checked, not just passwords."],
    ],
  }),
  blank("html-validasi-02", "<input name=\"nama\" [[0]]>\n<input type=\"password\" name=\"sandi\" [[1]]=\"8\">\n<input name=\"kodepos\" [[2]]=\"[0-9]{5}\" title=\"Tepat 5 angka\">", [["required"], ["minlength"], ["pattern"]], {
    title: "Pasang satpamnya",
    prompt: "Wajibkan nama diisi, minta password minimal 8 karakter, dan pastikan kode pos tepat 5 angka.",
    hint: "Atribut boolean untuk wajib, atribut panjang minimum, dan atribut pola.",
    explain: "`required` mewajibkan isi, `minlength` mengatur panjang minimal, dan `pattern` memeriksa pola dengan regex.",
  }, {
    title: "Post the guards",
    prompt: "Make the name required, require at least 8 characters for the password, and make sure the postcode is exactly 5 digits.",
    hint: "A boolean attribute for required, a minimum-length attribute, and a pattern attribute.",
    explain: "`required` makes a field mandatory, `minlength` sets a minimum length, and `pattern` checks a regex pattern.",
  }),
  challenge("html-validasi-03", "html", {
    starter: "<form>\n  <p><label>Username <input name=\"username\"></label></p>\n  <p><label>Umur <input type=\"number\" name=\"umur\"></label></p>\n  <p><label>Kode pos <input name=\"kodepos\"></label></p>\n  <button type=\"submit\">Daftar</button>\n</form>\n",
    solution: "<form>\n  <p><label>Username <input name=\"username\" required minlength=\"3\"></label></p>\n  <p><label>Umur <input type=\"number\" name=\"umur\" min=\"7\" max=\"100\"></label></p>\n  <p><label>Kode pos <input name=\"kodepos\" pattern=\"[0-9]{5}\" title=\"Tepat 5 angka\"></label></p>\n  <button type=\"submit\">Daftar</button>\n</form>\n",
    checks: [{ dom: { selector: "input[name=\"username\"][required][minlength=\"3\"]", exists: true } }, { dom: { selector: "input[name=\"umur\"][min=\"7\"][max=\"100\"]", exists: true } }, { dom: { selector: "input[name=\"kodepos\"][pattern=\"[0-9]{5}\"]", exists: true } }],
  }, {
    title: "Form pendaftaran yang aman",
    prompt: "Tambahkan validasi: username wajib diisi dan minimal 3 karakter, umur antara 7 dan 100, dan kode pos harus cocok dengan pola `[0-9]{5}`.",
    hint: "Tiga kolom, tiga jenis atribut: required + minlength, min + max, pattern.",
    explain: "Setiap aturan ditulis sebagai atribut, dan browser memeriksa semuanya saat tombol Daftar ditekan.",
    tests: ["Username required dan minlength=\"3\"", "Umur min=\"7\" dan max=\"100\"", "Kode pos memakai pattern=\"[0-9]{5}\""],
  }, {
    title: "A safer sign-up form",
    prompt: "Add validation: the username is required with at least 3 characters, the age is between 7 and 100, and the postcode must match the pattern `[0-9]{5}`.",
    hint: "Three fields, three kinds of attribute: required + minlength, min + max, pattern.",
    explain: "Each rule is an attribute, and the browser checks them all when Daftar (sign up) is pressed.",
    tests: ["Username is required with minlength=\"3\"", "Age has min=\"7\" and max=\"100\"", "Postcode uses pattern=\"[0-9]{5}\""],
  }),

  // 07 Head dan SEO
  quiz("html-head-01", 1, {
    title: "Kenapa charset paling atas?",
    prompt: "Kenapa `<meta charset=\"UTF-8\">` sebaiknya ditulis paling atas di dalam `<head>`?",
    hint: "Browser butuh kamus sebelum membaca huruf apa pun.",
    options: [
      ["Supaya halaman lebih cepat diunduh", "Charset tidak mengubah ukuran file."],
      ["Supaya browser tahu cara membaca huruf sebelum menemui teks seperti title", "Betul. Kalau title dibaca dulu dengan kamus yang salah, hurufnya bisa kacau."],
      ["Karena Google hanya membaca baris pertama", "Google membaca seluruh head."],
      ["Karena aturan HTML melarang meta di tempat lain", "Bukan larangan, tapi urutan ini mencegah huruf kacau."],
    ],
  }, {
    title: "Why charset first?",
    prompt: "Why should `<meta charset=\"UTF-8\">` be the first thing inside `<head>`?",
    hint: "The browser needs its dictionary before reading any characters.",
    options: [
      ["So the page downloads faster", "Charset doesn't change file size."],
      ["So the browser knows how to read characters before it meets text like the title", "Right. If the title is read with the wrong dictionary first, its characters can get garbled."],
      ["Because Google only reads the first line", "Google reads the whole head."],
      ["Because HTML forbids meta elsewhere", "It's not forbidden, but this order prevents garbled text."],
    ],
  }),
  arrange("html-head-02", [
    "<head>",
    "  <meta charset=\"UTF-8\">",
    "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
    "  <title>Pisang Goreng Kriuk | Dapur Rani</title>",
    "  <link rel=\"stylesheet\" href=\"style.css\">",
    "  <script src=\"app.js\" defer></script>",
    "</head>",
  ], {
    title: "Susun ruang mesin",
    prompt: "Urutkan isi `<head>` sesuai urutan yang disarankan di materi.",
    hint: "Charset pertama, lalu viewport, title, CSS, dan terakhir script.",
    explain: "Kamus huruf dulu, lalu pengaturan layar, judul, tampilan (CSS), dan perilaku (script dengan defer).",
  }, {
    title: "Arrange the engine room",
    prompt: "Put the contents of `<head>` in the order recommended in the lesson.",
    hint: "Charset first, then viewport, title, CSS, and the script last.",
    explain: "The character dictionary first, then screen settings, the title, looks (CSS) and behavior (a deferred script).",
  }),
  blank("html-head-03", "<meta name=\"[[0]]\" content=\"width=device-width, initial-scale=1\">\n<link rel=\"[[1]]\" href=\"style.css\">\n<script src=\"app.js\" [[2]]></script>", [["viewport"], ["stylesheet"], ["defer"]], {
    title: "Pas di HP, bergaya, dan cepat",
    prompt: "Lengkapi meta supaya halaman pas di layar HP, pasang file CSS, dan jalankan script tanpa menahan tampilan halaman.",
    hint: "Area tampilan layar disebut viewport. Lembar gaya = style sheet. Menunda = defer.",
    explain: "`viewport` membuat HP memakai lebar aslinya, `rel=\"stylesheet\"` memasang CSS, dan `defer` menjalankan script setelah HTML selesai dibaca.",
  }, {
    title: "Phone-ready, styled and fast",
    prompt: "Complete the meta so the page fits phone screens, attach the CSS file, and run the script without holding up the page.",
    hint: "The visible screen area is the viewport. A style sheet. To postpone is to defer.",
    explain: "`viewport` makes phones use their real width, `rel=\"stylesheet\"` attaches CSS, and `defer` runs the script after the HTML is read.",
  }),

  quiz("html-seo-01", 3, {
    title: "Gambar kartu yang hilang",
    prompt: "Kamu menulis `<meta property=\"og:image\" content=\"gambar/pisang.jpg\">`, tapi saat link dibagikan ke WhatsApp, gambarnya tidak muncul. Kenapa?",
    hint: "WhatsApp membaca halamanmu dari server mereka sendiri.",
    options: [
      ["Harus memakai name, bukan property", "Open Graph justru memakai `property`."],
      ["Format jpg tidak didukung", "jpg didukung dengan baik."],
      ["Harus ditulis di dalam body", "Semua meta ada di `<head>`."],
      ["Alamat gambarnya harus lengkap, diawali https://", "Betul. Aplikasi lain tidak tahu path relatif itu relatif terhadap apa, jadi butuh URL lengkap."],
    ],
  }, {
    title: "The missing card image",
    prompt: "You wrote `<meta property=\"og:image\" content=\"images/banana.jpg\">`, but when the link is shared on WhatsApp, no image shows. Why?",
    hint: "WhatsApp reads your page from its own servers.",
    options: [
      ["It should use name, not property", "Open Graph actually uses `property`."],
      ["jpg isn't supported", "jpg is well supported."],
      ["It must be inside body", "All meta tags go in `<head>`."],
      ["The image address must be complete, starting with https://", "Right. Other apps can't tell what a relative path is relative to, so they need a full URL."],
    ],
  }),
  blank("html-seo-02", "<meta [[0]]=\"description\" content=\"Resep pisang goreng renyah, siap dalam 20 menit.\">\n<meta [[1]]=\"og:title\" content=\"Pisang Goreng Kriuk\">\n<link rel=\"[[2]]\" href=\"https://dapurrani.id/resep/pisang-goreng\">", [["name"], ["property"], ["canonical"]], {
    title: "Tiga meta SEO",
    prompt: "Lengkapi atribut untuk meta description, atribut khusus tag Open Graph, dan jenis link yang menunjuk alamat resmi halaman.",
    hint: "Meta biasa memakai name. Open Graph memakai atribut lain. Alamat resmi disebut kanonis.",
    explain: "`name=\"description\"` untuk kalimat di hasil pencarian, `property=\"og:...\"` untuk Open Graph, dan `rel=\"canonical\"` untuk alamat resmi.",
  }, {
    title: "Three SEO tags",
    prompt: "Fill in the attribute for the meta description, the attribute Open Graph tags use, and the link type that points at the page's official address.",
    hint: "Plain meta tags use name. Open Graph uses another attribute. The official address is the canonical one.",
    explain: "`name=\"description\"` for the search result snippet, `property=\"og:...\"` for Open Graph, and `rel=\"canonical\"` for the official address.",
  }),
  challenge("html-seo-03", "html", {
    starter: "<!DOCTYPE html>\n<html lang=\"id\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <!-- title, description, og:title, og:image -->\n  </head>\n  <body>\n    <h1>Es Cendol Segar</h1>\n  </body>\n</html>\n",
    solution: "<!DOCTYPE html>\n<html lang=\"id\">\n  <head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Es Cendol Segar | Dapur Rani</title>\n    <meta name=\"description\" content=\"Resep es cendol segar dengan santan dan gula merah.\">\n    <meta property=\"og:title\" content=\"Es Cendol Segar\">\n    <meta property=\"og:image\" content=\"https://dapurrani.id/gambar/cendol.jpg\">\n  </head>\n  <body>\n    <h1>Es Cendol Segar</h1>\n  </body>\n</html>\n",
    checks: [{ dom: { selector: "head > title", exists: true } }, { dom: { selector: "meta[name=\"description\"][content]", exists: true } }, { dom: { selector: "meta[property=\"og:title\"][content]", exists: true } }, { dom: { selector: "meta[property=\"og:image\"][content^=\"https://\"]", exists: true } }],
  }, {
    title: "Siap dibagikan",
    prompt: "Lengkapi `<head>`: tambahkan `<title>`, `<meta name=\"description\">`, `<meta property=\"og:title\">`, dan `<meta property=\"og:image\">` dengan alamat gambar lengkap yang diawali `https://`.",
    hint: "Meta description memakai `name`, sedangkan Open Graph memakai `property`. Semua nilai ditulis di `content`.",
    explain: "Title dan description untuk Google, og:title dan og:image untuk kartu saat link dibagikan.",
    tests: ["Ada <title> di <head>", "Ada meta description", "Ada og:title", "og:image diawali https://"],
  }, {
    title: "Ready to share",
    prompt: "Complete `<head>`: add a `<title>`, a `<meta name=\"description\">`, a `<meta property=\"og:title\">`, and a `<meta property=\"og:image\">` with a full image address starting with `https://`.",
    hint: "The meta description uses `name`, while Open Graph uses `property`. Every value goes in `content`.",
    explain: "The title and description are for Google; og:title and og:image build the card when the link is shared.",
    tests: ["A <title> in <head>", "A meta description", "An og:title", "og:image starts with https://"],
  }),

  quiz("html-entity-01", 1, {
    title: "Tulisan yang hilang",
    prompt: "Kamu menulis `<p>Rumus: a <b dan b> c</p>`, tapi hasilnya aneh. Bagaimana cara menampilkan tanda `<` sebagai teks biasa?",
    hint: "Kurang dari dalam bahasa Inggris adalah less than.",
    options: [
      ["Tulis `\\<`", "HTML tidak memakai garis miring terbalik untuk meloloskan karakter."],
      ["Tulis `&lt;`", "Betul. `&lt;` ditampilkan sebagai `<` tanpa dianggap awal tag."],
      ["Bungkus dengan tanda kutip", "Tanda kutip tidak mengubah cara browser membaca `<`."],
      ["Tidak bisa ditampilkan sama sekali", "Bisa, dengan entity."],
    ],
  }, {
    title: "The vanishing text",
    prompt: "You wrote `<p>Formula: a <b and b> c</p>`, but the result looks wrong. How do you show the `<` sign as plain text?",
    hint: "Less than.",
    options: [
      ["Write `\\<`", "HTML doesn't escape characters with a backslash."],
      ["Write `&lt;`", "Right. `&lt;` shows as `<` without being read as the start of a tag."],
      ["Wrap it in quotes", "Quotes don't change how the browser reads `<`."],
      ["It can't be shown at all", "It can, with an entity."],
    ],
  }),
  blank("html-entity-02", "<p>Roti [[0]] Kue</p>\n<p>Harga: Rp[[1]]15.000</p>\n<p>[[2]] 2026 Dapur Rani</p>", [["&amp;"], ["&nbsp;"], ["&copy;"]], {
    title: "Tiga entity",
    prompt: "Isi entity untuk tanda `&`, spasi yang merekatkan Rp dengan angkanya, dan simbol hak cipta ©.",
    hint: "ampersand, non-breaking space, copyright. Jangan lupa `&` di depan dan `;` di belakang.",
    explain: "`&amp;` menampilkan `&`, `&nbsp;` adalah spasi yang tidak bisa putus, dan `&copy;` menampilkan ©.",
  }, {
    title: "Three entities",
    prompt: "Fill in the entity for the `&` sign, the space that glues Rp to its number, and the copyright symbol ©.",
    hint: "ampersand, non-breaking space, copyright. Remember the leading `&` and the trailing `;`.",
    explain: "`&amp;` shows `&`, `&nbsp;` is a space that never breaks, and `&copy;` shows ©.",
  }),
  challenge("html-entity-03", "html", {
    starter: "<h1>Belajar Tag Judul</h1>\n<!-- Tampilkan tulisan <h1>Halo</h1> apa adanya di paragraf ini -->\n<p id=\"contoh\"></p>\n",
    solution: "<h1>Belajar Tag Judul</h1>\n<p id=\"contoh\">&lt;h1&gt;Halo&lt;/h1&gt;</p>\n",
    checks: [{ dom: { selector: "#contoh", text: "<h1>Halo</h1>" } }, { dom: { selector: "#contoh h1", exists: false } }, { dom: { selector: "h1", count: 1 } }],
  }, {
    title: "Tampilkan kodenya",
    prompt: "Isi paragraf `#contoh` supaya pengunjung melihat tulisan `<h1>Halo</h1>` apa adanya, bukan judul besar.",
    hint: "Ganti `<` dengan `&lt;` dan `>` dengan `&gt;`.",
    explain: "Dengan entity, browser menampilkan tanda kurung sudut sebagai teks dan tidak membuat elemen `<h1>` baru.",
    tests: ["Paragraf menampilkan <h1>Halo</h1>", "Tidak ada elemen h1 di dalam paragraf", "Hanya ada satu judul h1 di halaman"],
  }, {
    title: "Show the code",
    prompt: "Fill the `#contoh` paragraph so visitors see the text `<h1>Halo</h1>` as is, not a big heading.",
    hint: "Replace `<` with `&lt;` and `>` with `&gt;`.",
    explain: "With entities the browser shows the angle brackets as text and doesn't create a new `<h1>` element.",
    tests: ["The paragraph shows <h1>Halo</h1>", "No h1 element inside the paragraph", "Only one h1 heading on the page"],
  }),

  quiz("html-a11y-01", 2, {
    title: "Tombol yang tidak bisa ditekan",
    prompt: "Pengguna keyboard tidak bisa menekan tombol \"Pesan\" di halamanmu. Kodenya `<div class=\"tombol\" onclick=\"pesan()\">Pesan</div>`. Perbaikan terbaik?",
    hint: "Ingat aturan pertama ARIA.",
    options: [
      ["Tambahkan aria-label=\"Pesan\"", "Nama sudah ada dari teksnya. Masalahnya, div tidak bisa difokus."],
      ["Ganti warna supaya lebih terlihat", "Warna tidak membuat div bisa ditekan dengan keyboard."],
      ["Ganti div dengan button", "Betul. `<button>` otomatis bisa difokus, ditekan dengan Enter atau Spasi, dan diumumkan sebagai tombol."],
      ["Tambahkan role=\"button\" saja", "Peran saja tidak membuat elemen bisa difokus dan ditekan."],
    ],
  }, {
    title: "The button nobody can press",
    prompt: "Keyboard users can't press the \"Order\" button on your page. The code is `<div class=\"button\" onclick=\"order()\">Order</div>`. Best fix?",
    hint: "Remember the first rule of ARIA.",
    options: [
      ["Add aria-label=\"Order\"", "It already has a name from its text. The problem is that a div can't take focus."],
      ["Change its color so it stands out", "Color doesn't make a div keyboard-operable."],
      ["Replace the div with a button", "Right. `<button>` takes focus, works with Enter or Space, and is announced as a button."],
      ["Just add role=\"button\"", "A role alone doesn't make an element focusable or pressable."],
    ],
  }),
  blank("html-a11y-02", "<button [[0]]=\"Cari\">🔍</button>\n<p><span [[1]]=\"true\">⭐</span> Menu favorit</p>\n<p [[2]]=\"polite\" id=\"status\">Keranjang kosong</p>", [["aria-label"], ["aria-hidden"], ["aria-live"]], {
    title: "Tiga atribut ARIA",
    prompt: "Beri nama pada tombol ikon, sembunyikan bintang hiasan dari pembaca layar, dan umumkan perubahan isi status.",
    hint: "Semuanya diawali `aria-`: label, hidden, live.",
    explain: "`aria-label` memberi nama, `aria-hidden=\"true\"` menyembunyikan hiasan, dan `aria-live=\"polite\"` mengumumkan perubahan.",
  }, {
    title: "Three ARIA attributes",
    prompt: "Name the icon button, hide the decorative star from screen readers, and announce changes to the status text.",
    hint: "They all start with `aria-`: label, hidden, live.",
    explain: "`aria-label` gives a name, `aria-hidden=\"true\"` hides decoration, and `aria-live=\"polite\"` announces changes.",
  }),
  challenge("html-a11y-03", "html", {
    starter: "<!-- Tambahkan link \"Langsung ke isi\" di sini -->\n<nav>\n  <a href=\"#\">Beranda</a>\n  <a href=\"#\">Resep</a>\n</nav>\n<!-- Ubah div ini menjadi main dengan id=\"isi\" -->\n<div>\n  <h1>Resep Hari Ini</h1>\n  <!-- Beri nama tombol ini dengan aria-label=\"Simpan resep\" -->\n  <button>❤</button>\n</div>\n",
    solution: "<a href=\"#isi\">Langsung ke isi</a>\n<nav>\n  <a href=\"#\">Beranda</a>\n  <a href=\"#\">Resep</a>\n</nav>\n<main id=\"isi\">\n  <h1>Resep Hari Ini</h1>\n  <button aria-label=\"Simpan resep\">❤</button>\n</main>\n",
    checks: [{ dom: { selector: "main#isi", exists: true } }, { dom: { selector: "a[href=\"#isi\"]", exists: true } }, { dom: { selector: "main button", attr: { "aria-label": "Simpan resep" } } }],
  }, {
    title: "Halaman ramah keyboard",
    prompt: "Ubah `<div>` menjadi `<main id=\"isi\">`, tambahkan link `<a href=\"#isi\">` di paling atas, dan beri tombol hati `aria-label=\"Simpan resep\"`.",
    hint: "Link skip menunjuk ke id area utama memakai tanda `#`.",
    explain: "Landmark `<main>`, link skip, dan nama untuk tombol ikon membuat halaman nyaman bagi pengguna keyboard dan pembaca layar.",
    tests: ["Ada <main id=\"isi\">", "Ada link ke #isi", "Tombol punya aria-label \"Simpan resep\""],
  }, {
    title: "A keyboard-friendly page",
    prompt: "Turn the `<div>` into `<main id=\"isi\">`, add an `<a href=\"#isi\">` link at the very top, and give the heart button `aria-label=\"Simpan resep\"`.",
    hint: "A skip link points at the main area's id with `#`.",
    explain: "A `<main>` landmark, a skip link, and a name for the icon button make the page comfortable for keyboard and screen reader users.",
    tests: ["A <main id=\"isi\">", "A link to #isi", "The button has aria-label \"Simpan resep\""],
  }),

  quiz("html-details-01", 0, {
    title: "Judul yang bisa diklik",
    prompt: "Di dalam `<details>`, elemen apa yang menjadi judul yang selalu terlihat dan bisa diklik?",
    hint: "Ringkasan.",
    options: [
      ["`<summary>`", "Betul. `<summary>` adalah anak pertama `<details>` dan selalu tampil."],
      ["`<legend>`", "`<legend>` adalah judul untuk `<fieldset>` di form."],
      ["`<caption>`", "`<caption>` adalah judul tabel."],
      ["`<title>`", "`<title>` adalah judul halaman di tab browser."],
    ],
  }, {
    title: "The clickable heading",
    prompt: "Inside `<details>`, which element is the always-visible, clickable heading?",
    hint: "A summary.",
    options: [
      ["`<summary>`", "Right. `<summary>` is the first child of `<details>` and always shows."],
      ["`<legend>`", "`<legend>` titles a `<fieldset>` in a form."],
      ["`<caption>`", "`<caption>` titles a table."],
      ["`<title>`", "`<title>` is the page title in the browser tab."],
    ],
  }),
  blank("html-details-02", "<button id=\"buka\">Hapus</button>\n<dialog id=\"yakin\">\n  <p>Yakin menghapus?</p>\n  <form method=\"[[0]]\">\n    <button>Batal</button>\n  </form>\n</dialog>\n<script>\n  document.querySelector(\"#buka\").onclick = () => document.querySelector(\"#yakin\").[[1]]();\n</script>", [["dialog"], ["showModal"]], {
    title: "Buka dan tutup dialog",
    prompt: "Lengkapi supaya tombol di dalam form menutup dialog, dan tombol Hapus membuka dialog sebagai modal.",
    hint: "Method form-nya sama dengan nama elemennya. Fungsi pembukanya: tampilkan sebagai modal.",
    explain: "`method=\"dialog\"` membuat tombol di form menutup dialog, dan `showModal()` membukanya dengan latar terkunci.",
  }, {
    title: "Open and close a dialog",
    prompt: "Complete the code so the button inside the form closes the dialog, and the Delete button opens it as a modal.",
    hint: "The form method has the same name as the element. The opener shows it as a modal.",
    explain: "`method=\"dialog\"` makes form buttons close the dialog, and `showModal()` opens it with the page behind locked.",
  }),
  challenge("html-details-03", "html", {
    starter: "<h1>FAQ Dapur Rani</h1>\n<!-- Buat dua <details name=\"faq\">, masing-masing dengan <summary> dan <p> -->\n",
    solution: "<h1>FAQ Dapur Rani</h1>\n<details name=\"faq\">\n  <summary>Buka jam berapa?</summary>\n  <p>Setiap hari pukul 07.00.</p>\n</details>\n<details name=\"faq\">\n  <summary>Bisa pesan antar?</summary>\n  <p>Bisa, lewat WhatsApp.</p>\n</details>\n",
    checks: [{ dom: { selector: "details[name=\"faq\"]", count: 2 } }, { dom: { selector: "details > summary:first-child", count: 2 } }, { dom: { selector: "details > p", count: 2 } }],
  }, {
    title: "Akordeon FAQ",
    prompt: "Buat dua `<details name=\"faq\">`. Masing-masing berisi `<summary>` sebagai pertanyaan di urutan pertama, lalu `<p>` sebagai jawaban.",
    hint: "`name` yang sama membuat hanya satu yang bisa terbuka.",
    explain: "Dua `<details>` dengan `name` sama menjadi akordeon. `<summary>` di urutan pertama menjadi judul yang bisa diklik.",
    tests: ["Ada 2 details dengan name=\"faq\"", "Setiap details diawali summary", "Setiap details punya paragraf jawaban"],
  }, {
    title: "FAQ accordion",
    prompt: "Make two `<details name=\"faq\">`. Each holds a `<summary>` question first, then a `<p>` answer.",
    hint: "The same `name` lets only one be open at a time.",
    explain: "Two `<details>` with the same `name` become an accordion. The `<summary>` placed first is the clickable heading.",
    tests: ["2 details with name=\"faq\"", "Each details starts with a summary", "Each details has an answer paragraph"],
  }),

  quiz("html-grafis-01", 2, {
    title: "Logo yang tajam",
    prompt: "Kamu butuh logo toko yang tetap tajam di layar HP kecil maupun banner besar, dan warnanya bisa diganti dengan CSS. Pilihan terbaik?",
    hint: "Gambar dari rumus, bukan dari piksel.",
    options: [
      ["`<canvas>`", "Canvas berupa piksel dan butuh JavaScript, kurang cocok untuk logo."],
      ["Foto .jpg ukuran besar", "jpg bisa pecah saat diperbesar dan warnanya tidak bisa diubah CSS."],
      ["`<svg>`", "Betul. SVG tetap tajam di ukuran berapa pun dan setiap bentuknya bisa diberi CSS."],
      ["Emoji", "Emoji tampil berbeda di setiap perangkat."],
    ],
  }, {
    title: "A crisp logo",
    prompt: "You need a shop logo that stays crisp on a tiny phone and on a huge banner, with colors you can change in CSS. Best choice?",
    hint: "Drawn from formulas, not pixels.",
    options: [
      ["`<canvas>`", "Canvas is pixels and needs JavaScript, a poor fit for a logo."],
      ["A large .jpg photo", "A jpg blurs when enlarged and CSS can't recolor it."],
      ["`<svg>`", "Right. SVG stays sharp at any size and each shape can be styled with CSS."],
      ["An emoji", "Emoji look different on every device."],
    ],
  }),
  blank("html-grafis-02", "<svg width=\"200\" height=\"120\">\n  <[[0]] x=\"10\" y=\"10\" width=\"80\" height=\"60\" fill=\"gold\" />\n  <[[1]] cx=\"150\" cy=\"60\" r=\"40\" fill=\"tomato\" />\n</svg>", [["rect"], ["circle"]], {
    title: "Bentuk SVG",
    prompt: "Isi nama elemen untuk persegi panjang dan lingkaran.",
    hint: "Lihat atributnya: x, y, width, height untuk yang pertama; cx, cy, r untuk yang kedua.",
    explain: "`<rect>` memakai titik pojok dan ukuran, sedangkan `<circle>` memakai titik tengah dan jari-jari.",
  }, {
    title: "SVG shapes",
    prompt: "Fill in the element names for the rectangle and the circle.",
    hint: "Look at the attributes: x, y, width, height for the first; cx, cy, r for the second.",
    explain: "`<rect>` uses a corner point and a size, while `<circle>` uses a center point and a radius.",
  }),
  challenge("html-grafis-03", "html", {
    starter: "<!-- Buat <svg> berukuran 200 x 200 berisi satu <circle> dengan fill=\"gold\" -->\n<!-- Beri svg role=\"img\" dan aria-label=\"Matahari\" -->\n",
    solution: "<svg width=\"200\" height=\"200\" viewBox=\"0 0 200 200\" role=\"img\" aria-label=\"Matahari\">\n  <circle cx=\"100\" cy=\"100\" r=\"60\" fill=\"gold\" />\n</svg>\n",
    checks: [{ dom: { selector: "svg", attr: { width: "200", height: "200" } } }, { dom: { selector: "svg circle[fill=\"gold\"][r]", exists: true } }, { dom: { selector: "svg", attr: { role: "img", "aria-label": "Matahari" } } }],
  }, {
    title: "Gambar matahari",
    prompt: "Buat `<svg>` dengan `width=\"200\"` dan `height=\"200\"`. Di dalamnya ada `<circle>` dengan `r` dan `fill=\"gold\"`. Beri svg `role=\"img\"` dan `aria-label=\"Matahari\"`.",
    hint: "Letakkan titik tengah di 100, 100 supaya lingkarannya di tengah.",
    explain: "`<circle>` butuh `cx`, `cy`, dan `r`. `role` dan `aria-label` memberi nama gambar untuk pembaca layar.",
    tests: ["svg berukuran 200 x 200", "Ada lingkaran emas dengan r", "svg punya role=\"img\" dan aria-label \"Matahari\""],
  }, {
    title: "Draw a sun",
    prompt: "Create an `<svg>` with `width=\"200\"` and `height=\"200\"`. Inside, a `<circle>` with an `r` and `fill=\"gold\"`. Give the svg `role=\"img\"` and `aria-label=\"Matahari\"`.",
    hint: "Put the center at 100, 100 so the circle sits in the middle.",
    explain: "`<circle>` needs `cx`, `cy` and `r`. `role` and `aria-label` name the image for screen readers.",
    tests: ["svg is 200 x 200", "A gold circle with an r", "svg has role=\"img\" and aria-label \"Matahari\""],
  }),

  quiz("html-api-01", 3, {
    title: "Tema yang diingat",
    prompt: "Pengguna memilih tema gelap. Besok saat membuka websitemu lagi, temanya harus tetap gelap. API mana yang paling cocok?",
    hint: "Isinya harus bertahan walau browser ditutup.",
    options: [
      ["sessionStorage", "Isinya hilang saat tab ditutup."],
      ["Geolocation", "Geolocation untuk lokasi, bukan menyimpan pilihan."],
      ["Drag and Drop", "Drag and drop untuk menyeret elemen."],
      ["localStorage", "Betul. `localStorage` menyimpan data sampai dihapus, cocok untuk pilihan tema."],
    ],
  }, {
    title: "A remembered theme",
    prompt: "A user picks dark mode. Tomorrow, when they open your site again, it should still be dark. Which API fits best?",
    hint: "The data has to survive closing the browser.",
    options: [
      ["sessionStorage", "Its data is gone when the tab closes."],
      ["Geolocation", "Geolocation is for location, not saving choices."],
      ["Drag and Drop", "Drag and drop is for dragging elements."],
      ["localStorage", "Right. `localStorage` keeps data until it's removed, perfect for a theme choice."],
    ],
  }),
  blank("html-api-02", "localStorage.[[0]](\"tema\", \"gelap\");\nconst tema = localStorage.[[1]](\"tema\");\nlocalStorage.[[2]](\"tema\");", [["setItem"], ["getItem"], ["removeItem"]], {
    title: "Laci localStorage",
    prompt: "Lengkapi tiga fungsi untuk menyimpan, mengambil, lalu menghapus data `tema`.",
    hint: "set, get, remove, ditambah Item.",
    explain: "`setItem` menyimpan, `getItem` mengambil, dan `removeItem` menghapus data dengan nama tertentu.",
  }, {
    title: "The localStorage drawer",
    prompt: "Complete the three functions that save, read, then remove the `tema` data.",
    hint: "set, get, remove, plus Item.",
    explain: "`setItem` saves, `getItem` reads, and `removeItem` deletes data under a given name.",
  }),
  challenge("html-api-03", "html", {
    starter: "<!-- Buat dua kartu <p class=\"kartu\"> yang bisa diseret -->\n<div id=\"tugas\">\n  <p class=\"kartu\">Belajar HTML</p>\n  <p class=\"kartu\">Belajar CSS</p>\n</div>\n<!-- Tambahkan juga <button> sebagai cara lain tanpa menyeret -->\n",
    solution: "<div id=\"tugas\">\n  <p class=\"kartu\" draggable=\"true\">Belajar HTML</p>\n  <p class=\"kartu\" draggable=\"true\">Belajar CSS</p>\n</div>\n<button>Pindahkan ke Selesai</button>\n",
    checks: [{ dom: { selector: ".kartu[draggable=\"true\"]", count: 2 } }, { dom: { selector: "#tugas .kartu", count: 2 } }, { dom: { selector: "button", exists: true } }],
  }, {
    title: "Kartu yang bisa diseret",
    prompt: "Beri kedua `.kartu` atribut `draggable=\"true\"`, lalu tambahkan satu `<button>` sebagai cara lain untuk memindahkan tanpa menyeret.",
    hint: "Atribut `draggable` diberi nilai `\"true\"`, bukan dibiarkan kosong.",
    explain: "`draggable=\"true\"` membuat elemen bisa diseret. Tombol cadangan membuat fitur tetap bisa dipakai dengan keyboard.",
    tests: ["2 kartu punya draggable=\"true\"", "Kedua kartu tetap di dalam #tugas", "Ada tombol cadangan"],
  }, {
    title: "Draggable cards",
    prompt: "Give both `.kartu` elements `draggable=\"true\"`, then add one `<button>` as a way to move cards without dragging.",
    hint: "`draggable` takes the value `\"true\"`, it isn't left empty.",
    explain: "`draggable=\"true\"` makes an element draggable. A backup button keeps the feature usable by keyboard.",
    tests: ["2 cards have draggable=\"true\"", "Both cards stay inside #tugas", "A backup button exists"],
  }),

  quiz("html-porto-01", 1, {
    title: "Menu yang melompat",
    prompt: "Bagian proyek di portofoliomu ditulis `<section id=\"proyek\">`. Link menu mana yang membuat halaman melompat ke sana?",
    hint: "Tanda pagar menunjuk ke sebuah id di halaman yang sama.",
    options: [
      ["`<a href=\"proyek\">`", "Tanpa `#`, browser mencari file bernama proyek."],
      ["`<a href=\"#proyek\">`", "Betul. `#` diikuti id membuat halaman melompat ke elemen itu."],
      ["`<a id=\"#proyek\">`", "`id` tidak membuat link. Tujuan link ada di `href`."],
      ["`<a href=\".proyek\">`", "Titik dipakai untuk class di CSS, bukan untuk alamat link."],
    ],
  }, {
    title: "A jumping menu",
    prompt: "The projects section of your portfolio is `<section id=\"proyek\">`. Which menu link makes the page jump there?",
    hint: "A hash sign points at an id on the same page.",
    options: [
      ["`<a href=\"proyek\">`", "Without `#`, the browser looks for a file named proyek."],
      ["`<a href=\"#proyek\">`", "Right. `#` followed by an id makes the page jump to that element."],
      ["`<a id=\"#proyek\">`", "`id` doesn't make a link. A link's target goes in `href`."],
      ["`<a href=\".proyek\">`", "A dot is for classes in CSS, not link addresses."],
    ],
  }),
  arrange("html-porto-02", [
    "<body>",
    "  <header>",
    "    <h1>Rani Putri</h1>",
    "  </header>",
    "  <main>",
    "    <section id=\"proyek\">",
    "      <h2>Proyek</h2>",
    "      <article>",
    "        <h3>Halaman Resep</h3>",
    "      </article>",
    "    </section>",
    "  </main>",
    "  <footer>&copy; 2026 Rani</footer>",
    "</body>",
  ], {
    title: "Susun kerangka portofolio",
    prompt: "Urutkan kerangka halaman portofolio: header dengan nama, main berisi bagian proyek, lalu footer.",
    hint: "Ikuti urutan judul: h1 di header, h2 untuk bagian, h3 di dalam article.",
    explain: "Header di atas, isi utama di `<main>`, dan footer di bawah. Judul turun berurutan dari `<h1>` ke `<h3>`.",
  }, {
    title: "Arrange the portfolio skeleton",
    prompt: "Put the portfolio skeleton in order: a header with the name, main holding the projects section, then the footer.",
    hint: "Follow the heading order: h1 in the header, h2 for the section, h3 inside the article.",
    explain: "Header on top, main content in `<main>`, footer at the bottom. Headings step down in order from `<h1>` to `<h3>`.",
  }),
  challenge("html-porto-03", "html", {
    starter: "<header>\n  <h1>Nama Kamu</h1>\n  <!-- nav dengan link ke #tentang dan #kontak -->\n</header>\n<main>\n  <!-- section#tentang berisi h2 dan img dengan alt -->\n  <!-- section#kontak berisi form: label + input type=\"email\" -->\n</main>\n",
    solution: "<header>\n  <h1>Nama Kamu</h1>\n  <nav>\n    <a href=\"#tentang\">Tentang</a>\n    <a href=\"#kontak\">Kontak</a>\n  </nav>\n</header>\n<main>\n  <section id=\"tentang\">\n    <h2>Tentang Aku</h2>\n    <img src=\"https://picsum.photos/id/64/160/160\" alt=\"Foto diriku\">\n  </section>\n  <section id=\"kontak\">\n    <h2>Kontak</h2>\n    <form>\n      <label for=\"email\">Email</label>\n      <input id=\"email\" name=\"email\" type=\"email\">\n    </form>\n  </section>\n</main>\n",
    checks: [
      { dom: { selector: "nav a[href=\"#tentang\"]", exists: true } },
      { dom: { selector: "nav a[href=\"#kontak\"]", exists: true } },
      { dom: { selector: "main section#tentang h2", exists: true } },
      { dom: { selector: "section#tentang img[alt]:not([alt=\"\"])", exists: true } },
      { dom: { selector: "section#kontak form label[for=\"email\"]", exists: true } },
      { dom: { selector: "section#kontak input#email[type=\"email\"]", exists: true } },
    ],
  }, {
    title: "Portofolio mini",
    prompt: "Lengkapi halaman: `<nav>` dengan link ke `#tentang` dan `#kontak`, `<section id=\"tentang\">` berisi `<h2>` dan `<img>` dengan `alt`, serta `<section id=\"kontak\">` berisi form dengan `<label for=\"email\">` dan `<input id=\"email\" type=\"email\">`.",
    hint: "Link lompat memakai `href=\"#id\"`. Label terhubung ke input lewat `for` yang sama dengan `id` input.",
    explain: "Navigasi lompat, judul berurutan, gambar dengan alt, dan form berlabel adalah inti halaman portofolio yang rapi.",
    tests: ["Nav punya link ke #tentang", "Nav punya link ke #kontak", "Bagian tentang punya h2", "Gambar di bagian tentang punya alt", "Form kontak punya label untuk email", "Ada input email dengan id=\"email\""],
  }, {
    title: "Mini portfolio",
    prompt: "Complete the page: a `<nav>` with links to `#tentang` and `#kontak`, a `<section id=\"tentang\">` holding an `<h2>` and an `<img>` with `alt`, and a `<section id=\"kontak\">` holding a form with `<label for=\"email\">` and `<input id=\"email\" type=\"email\">`.",
    hint: "Jump links use `href=\"#id\"`. A label connects to its input through a `for` matching the input's `id`.",
    explain: "Jump navigation, ordered headings, images with alt, and labeled forms are the core of a tidy portfolio page.",
    tests: ["Nav links to #tentang", "Nav links to #kontak", "The about section has an h2", "The about image has alt", "The contact form has a label for email", "An email input with id=\"email\""],
  }),
];

export default pack;
