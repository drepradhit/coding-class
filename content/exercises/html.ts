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
];

export default pack;
