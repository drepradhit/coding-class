import { arrange, blank, challenge, quiz } from "@/lib/exercise-pack";

// css course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  // 01 Pengenalan
  quiz("css-pengenalan-01", 1, {
    title: "Tugas CSS",
    prompt: "Kalau HTML adalah kerangka rumah, CSS itu bagian yang mana?",
    hint: "CSS mengatur tampilan, bukan isi.",
    options: [
      ["Pondasi dan dinding", "Itu struktur, tugas HTML."],
      ["Cat, perabot, dan tata ruang", "Betul. CSS mengatur warna, ukuran, jarak, dan tata letak."],
      ["Listrik dan saklar yang bisa ditekan", "Perilaku interaktif adalah tugas JavaScript."],
      ["Sertifikat tanah rumah", "Tidak ada hubungannya dengan tampilan halaman."],
    ],
  }, {
    title: "CSS's job",
    prompt: "If HTML is the frame of a house, which part is CSS?",
    hint: "CSS controls the look, not the content.",
    options: [
      ["The foundation and walls", "That's structure, which is HTML's job."],
      ["The paint, furniture and floor plan", "Right. CSS controls colors, sizes, spacing and layout."],
      ["The wiring and switches you can press", "Interactive behavior is JavaScript's job."],
      ["The land certificate", "That has nothing to do with how a page looks."],
    ],
  }),
  blank("css-pengenalan-02", "h1 [[0]]\n  color[[1]] tomato[[2]]\n  font-size: 32px;\n[[3]]", [["{"], [":"], [";"], ["}"]], {
    title: "Lengkapi tanda bacanya",
    prompt: "Isi tanda baca yang hilang supaya aturan CSS ini valid.",
    hint: "Kurung kurawal membungkus blok, titik dua memisahkan properti dan nilai, titik koma menutup deklarasi.",
    explain: "Setiap aturan: selektor, kurung kurawal buka, deklarasi `properti: nilai;`, lalu kurung kurawal tutup.",
  }, {
    title: "Fill in the punctuation",
    prompt: "Fill in the missing punctuation so this CSS rule is valid.",
    hint: "Curly braces wrap the block, a colon separates property and value, a semicolon ends a declaration.",
    explain: "Every rule: selector, opening brace, `property: value;` declarations, then a closing brace.",
  }),
  challenge("css-pengenalan-03", "html", {
    starter: "<style>\n  /* Write a rule for h1 and one for p */\n</style>\n\n<h1>Warung Bu Siti</h1>\n<p>Buka setiap hari pukul 06.00.</p>\n",
    solution: "<style>\n  h1 {\n    color: green;\n    font-size: 40px;\n  }\n  p {\n    color: gray;\n  }\n</style>\n\n<h1>Warung Bu Siti</h1>\n<p>Buka setiap hari pukul 06.00.</p>\n",
    checks: [
      { dom: { selector: "h1", style: { color: "rgb(0, 128, 0)" } } },
      { dom: { selector: "h1", style: { "font-size": "40px" } } },
      { dom: { selector: "p", style: { color: "rgb(128, 128, 128)" } } },
    ],
  }, {
    title: "Aturan pertamamu",
    prompt: "Buat judul `h1` berwarna `green` dengan ukuran `40px`, lalu paragraf `p` berwarna `gray`.",
    hint: "Dua aturan: `h1 { ... }` dan `p { ... }`. Jangan lupa titik dua dan titik koma.",
    tests: ["Judul berwarna hijau", "Judul berukuran 40px", "Paragraf berwarna abu-abu"],
  }, {
    title: "Your first rules",
    prompt: "Make the `h1` heading `green` at `40px`, and the `p` paragraph `gray`.",
    hint: "Two rules: `h1 { ... }` and `p { ... }`. Don't forget colons and semicolons.",
    tests: ["Heading is green", "Heading is 40px", "Paragraph is gray"],
  }),
  quiz("css-pasang-01", 2, {
    title: "Situs lima halaman",
    prompt: "Kamu membuat situs warung dengan 5 halaman yang tampilannya seragam. Cara memasang CSS mana yang paling tepat?",
    hint: "Pikirkan apa yang terjadi saat warna utama perlu diganti.",
    options: [
      ["Inline di setiap tag", "Setiap perubahan harus diulang di ratusan tag."],
      ["Tag `style` di setiap halaman", "Masih harus mengubah 5 tempat setiap kali ada perubahan."],
      ["Satu file `.css` yang ditautkan dengan `link`", "Betul. Ubah satu file, kelima halaman ikut berubah, dan browser bisa menyimpannya di cache."],
      ["Tidak perlu CSS", "Halamannya akan tampil polos tanpa gaya."],
    ],
  }, {
    title: "A five-page site",
    prompt: "You're building a warung site with 5 pages that share one look. Which way of adding CSS fits best?",
    hint: "Think about what happens when the main color needs to change.",
    options: [
      ["Inline on every tag", "Every change must be repeated on hundreds of tags."],
      ["A `style` tag on every page", "You'd still edit 5 places for every change."],
      ["One `.css` file linked with `link`", "Right. Change one file and all five pages follow, and the browser can cache it."],
      ["No CSS at all", "The pages would look plain and unstyled."],
    ],
  }),
  blank("css-pasang-02", "<head>\n  <link [[0]]=\"stylesheet\" [[1]]=\"style.css\">\n</head>", [["rel"], ["href"]], {
    title: "Menautkan file CSS",
    prompt: "Lengkapi tag `link` supaya halaman memakai file `style.css`.",
    hint: "Satu atribut menjelaskan hubungan file, satu lagi menunjuk alamatnya, sama seperti di tag `a`.",
    explain: "`rel=\"stylesheet\"` menyatakan bahwa file itu lembar gaya, dan `href` menunjuk lokasinya.",
  }, {
    title: "Linking a CSS file",
    prompt: "Complete the `link` tag so the page uses `style.css`.",
    hint: "One attribute states the relationship, the other points to the address, just like on an `a` tag.",
    explain: "`rel=\"stylesheet\"` says the file is a style sheet, and `href` points to where it lives.",
  }),
  challenge("css-pasang-03", "html", {
    starter: "<style>\n  /* Make every paragraph navy */\n</style>\n\n<p>Nasi uduk Rp15.000</p>\n<p>Lontong sayur Rp12.000</p>\n<p class=\"habis\">Bubur ayam (habis)</p>\n",
    solution: "<style>\n  p {\n    color: navy;\n  }\n</style>\n\n<p>Nasi uduk Rp15.000</p>\n<p>Lontong sayur Rp12.000</p>\n<p class=\"habis\" style=\"color: gray;\">Bubur ayam (habis)</p>\n",
    checks: [
      { dom: { selector: "p", style: { color: "rgb(0, 0, 128)" } } },
      { dom: { selector: "p:nth-of-type(2)", style: { color: "rgb(0, 0, 128)" } } },
      { dom: { selector: ".habis", style: { color: "rgb(128, 128, 128)" } } },
    ],
  }, {
    title: "Internal dan inline",
    prompt: "Di tag `style`, buat semua paragraf berwarna `navy`. Lalu beri paragraf `.habis` gaya inline `color: gray` supaya ia berbeda.",
    hint: "Satu aturan `p` di tag `style`, lalu atribut `style` langsung di tag paragraf terakhir.",
    tests: ["Paragraf pertama navy", "Paragraf kedua navy", "Menu habis berwarna abu-abu"],
  }, {
    title: "Internal and inline",
    prompt: "In the `style` tag, make every paragraph `navy`. Then give the `.habis` paragraph an inline `color: gray` so it stands out.",
    hint: "One `p` rule in the `style` tag, then a `style` attribute right on the last paragraph tag.",
    tests: ["First paragraph is navy", "Second paragraph is navy", "Sold-out item is gray"],
  }),
  // 02 Selektor
  quiz("css-selektor-01", 3, {
    title: "Titik atau pagar?",
    prompt: "Di HTML tertulis `<p class=\"promo\">`. Selektor mana yang memilihnya?",
    hint: "Class ditandai dengan satu simbol, id dengan simbol lain.",
    options: [
      ["`promo`", "Tanpa tanda apa pun, browser mencari tag bernama promo."],
      ["`#promo`", "Pagar dipakai untuk id, bukan class."],
      ["`class=promo`", "Itu cara menulis di HTML, bukan selektor CSS."],
      ["`.promo`", "Betul. Class ditulis dengan titik di depannya."],
    ],
  }, {
    title: "Dot or hash?",
    prompt: "The HTML says `<p class=\"promo\">`. Which selector picks it?",
    hint: "Classes use one symbol, ids use another.",
    options: [
      ["`promo`", "With no symbol, the browser looks for a tag called promo."],
      ["`#promo`", "The hash is for ids, not classes."],
      ["`class=promo`", "That's HTML syntax, not a CSS selector."],
      ["`.promo`", "Right. A class is written with a dot in front."],
    ],
  }),
  blank("css-selektor-02", "[[0]] {\n  margin: 0;\n}\nh1[[1]] h2 {\n  color: teal;\n}\n[[2]]keranjang {\n  background: gold;\n}", [["*"], [","], ["#"]], {
    title: "Tiga jenis selektor",
    prompt: "Isi selektor yang memilih semua elemen, gabungkan h1 dan h2 dalam satu aturan, lalu pilih elemen dengan `id=\"keranjang\"`.",
    hint: "Bintang untuk semua, koma untuk grouping, pagar untuk id.",
    explain: "`*` memilih semua elemen, koma menggabungkan selektor, dan `#` menandai id.",
  }, {
    title: "Three kinds of selectors",
    prompt: "Fill in a selector for every element, group h1 and h2 into one rule, then select the element with `id=\"keranjang\"`.",
    hint: "An asterisk for everything, a comma for grouping, a hash for ids.",
    explain: "`*` selects every element, a comma groups selectors, and `#` marks an id.",
  }),
  challenge("css-selektor-03", "html", {
    starter: "<style>\n  /* .harga: seagreen, .habis: gray */\n</style>\n\n<p>Es teh <span class=\"harga\">Rp5.000</span></p>\n<p>Kopi <span class=\"harga\">Rp6.000</span></p>\n<p>Jus alpukat <span class=\"harga habis\">Rp12.000</span></p>\n",
    solution: "<style>\n  .harga {\n    color: seagreen;\n    font-weight: bold;\n  }\n  .harga.habis {\n    color: gray;\n  }\n</style>\n\n<p>Es teh <span class=\"harga\">Rp5.000</span></p>\n<p>Kopi <span class=\"harga\">Rp6.000</span></p>\n<p>Jus alpukat <span class=\"harga habis\">Rp12.000</span></p>\n",
    checks: [
      { dom: { selector: ".harga", style: { color: "rgb(46, 139, 87)" } } },
      { dom: { selector: ".harga", style: { "font-weight": "700" } } },
      { dom: { selector: ".habis", style: { color: "rgb(128, 128, 128)" } } },
    ],
  }, {
    title: "Harga warung",
    prompt: "Beri semua `.harga` warna `seagreen` dan huruf tebal (`bold`). Harga yang juga punya class `habis` harus berwarna `gray`.",
    hint: "Satu aturan `.harga`, lalu satu aturan `.harga.habis` (ditempel tanpa spasi) di bawahnya.",
    tests: ["Harga berwarna seagreen", "Harga bercetak tebal", "Harga habis berwarna abu-abu"],
  }, {
    title: "Warung prices",
    prompt: "Give every `.harga` the color `seagreen` and `bold` text. A price that also has the class `habis` must be `gray`.",
    hint: "One `.harga` rule, then a `.harga.habis` rule (glued, no space) below it.",
    tests: ["Price is seagreen", "Price is bold", "Sold-out price is gray"],
  }),

  quiz("css-combinator-01", 0, {
    title: "Anak atau cucu?",
    prompt: "Selektor `.menu > li` memilih apa?",
    hint: "Tanda `>` hanya melihat satu tingkat ke bawah.",
    options: [
      ["`li` yang merupakan anak langsung `.menu`", "Betul. `>` hanya memilih anak langsung, cucu tidak ikut."],
      ["Semua `li` di dalam `.menu`, sedalam apa pun", "Itu arti spasi (descendant), bukan `>`."],
      ["`li` yang berada tepat setelah `.menu`", "Itu arti `+` (saudara berikutnya)."],
      ["`.menu` yang berisi `li`", "Itu lebih mirip `.menu:has(li)`."],
    ],
  }, {
    title: "Child or grandchild?",
    prompt: "What does `.menu > li` select?",
    hint: "The `>` sign only looks one level down.",
    options: [
      ["An `li` that is a direct child of `.menu`", "Right. `>` only picks direct children, grandchildren are left out."],
      ["Every `li` inside `.menu`, however deep", "That's what a space (descendant) does, not `>`."],
      ["An `li` right after `.menu`", "That's what `+` (next sibling) does."],
      ["A `.menu` that contains an `li`", "That's closer to `.menu:has(li)`."],
    ],
  }),
  blank("css-combinator-02", ".menu [[0]] li { font-weight: bold; }\nh2 [[1]] p { font-size: 20px; }\ninput[[[2]]=\"email\"] { background: #eef6ff; }", [[">"], ["+"], ["type"]], {
    title: "Pilih combinator",
    prompt: "Tebalkan hanya `li` yang anak langsung `.menu`, buat paragraf tepat setelah h2 lebih besar, dan input bertipe email berlatar biru muda.",
    hint: "Anak langsung memakai tanda lebih besar. Saudara persis berikutnya memakai plus. Atribut ditulis di kurung siku.",
    explain: "`>` memilih anak langsung, `+` memilih saudara tepat setelahnya, dan `[type=\"email\"]` memilih berdasarkan atribut.",
  }, {
    title: "Pick the combinator",
    prompt: "Make only the `li` elements that are direct children of `.menu` bold, the paragraph right after an h2 bigger, and email inputs light blue.",
    hint: "Direct children use the greater-than sign. The very next sibling uses plus. Attributes go in square brackets.",
    explain: "`>` selects direct children, `+` selects the sibling right after, and `[type=\"email\"]` selects by attribute.",
  }),
  challenge("css-combinator-03", "html", {
    starter: "<style>\n  /* links inside .menu: white; the p right after h2: teal */\n  .menu { background: #264653; padding: 8px; }\n</style>\n\n<nav class=\"menu\">\n  <a href=\"#\">Beranda</a>\n  <a href=\"#\">Menu</a>\n</nav>\n<h2>Kue Lapis</h2>\n<p class=\"intro\">Lembut dan manis.</p>\n<p class=\"lain\">Dijual setiap Sabtu.</p>\n<p>Baca <a class=\"luar\" href=\"#\">resepnya</a>.</p>\n",
    solution: "<style>\n  .menu { background: #264653; padding: 8px; }\n  .menu a { color: white; }\n  h2 + p { color: teal; }\n</style>\n\n<nav class=\"menu\">\n  <a href=\"#\">Beranda</a>\n  <a href=\"#\">Menu</a>\n</nav>\n<h2>Kue Lapis</h2>\n<p class=\"intro\">Lembut dan manis.</p>\n<p class=\"lain\">Dijual setiap Sabtu.</p>\n<p>Baca <a class=\"luar\" href=\"#\">resepnya</a>.</p>\n",
    checks: [
      { dom: { selector: ".menu a", style: { color: "rgb(255, 255, 255)" } } },
      { dom: { selector: ".intro", style: { color: "rgb(0, 128, 128)" } } },
      { dom: { selector: ".lain", style: { color: "rgb(0, 0, 0)" } } },
    ],
  }, {
    title: "Tanpa menambah class",
    prompt: "Tanpa mengubah HTML: buat link di dalam `.menu` berwarna `white`, dan hanya paragraf yang tepat setelah `h2` berwarna `teal`.",
    hint: "Pakai `.menu a` untuk keturunan dan `h2 + p` untuk saudara tepat setelahnya.",
    tests: ["Link menu berwarna putih", "Paragraf pembuka berwarna teal", "Paragraf berikutnya tetap hitam"],
  }, {
    title: "No extra classes",
    prompt: "Without editing the HTML: make links inside `.menu` `white`, and only the paragraph right after `h2` `teal`.",
    hint: "Use `.menu a` for descendants and `h2 + p` for the sibling right after.",
    tests: ["Menu links are white", "Intro paragraph is teal", "The next paragraph stays black"],
  }),

  quiz("css-pseudo-01", 2, {
    title: "Fokus yang hilang",
    prompt: "Desainer minta garis fokus biru bawaan dihapus karena \"jelek\". Apa yang sebaiknya kamu lakukan?",
    hint: "Pengguna keyboard perlu tahu posisi fokusnya.",
    options: [
      ["Tulis `:focus { outline: none; }` dan selesai", "Pengguna keyboard jadi tidak tahu sedang berada di mana."],
      ["Pakai `:hover` sebagai ganti fokus", "Keyboard tidak memicu hover sama sekali."],
      ["Ganti dengan gaya `:focus-visible` yang sesuai desain", "Betul. Fokus tetap terlihat saat memakai keyboard, dan tampilannya cocok dengan desain."],
      ["Matikan tombol `Tab` dengan JavaScript", "Itu membuat halaman tidak bisa dipakai tanpa mouse."],
    ],
  }, {
    title: "The missing focus ring",
    prompt: "A designer wants the default blue focus ring removed because it's \"ugly\". What should you do?",
    hint: "Keyboard users need to know where focus is.",
    options: [
      ["Write `:focus { outline: none; }` and stop", "Keyboard users lose track of where they are."],
      ["Use `:hover` instead of focus", "A keyboard never triggers hover."],
      ["Replace it with a `:focus-visible` style that fits the design", "Right. Focus stays visible for keyboard users and matches the design."],
      ["Disable the `Tab` key with JavaScript", "That makes the page unusable without a mouse."],
    ],
  }),
  blank("css-pseudo-02", "li:[[0]] { font-weight: bold; }\ntr:nth-child([[1]]) { background: #f3f3f3; }\nbutton[[2]]hover { background: darkgreen; }", [["first-child"], ["even", "2n"], [":"]], {
    title: "Pseudo-class yang pas",
    prompt: "Tebalkan item list pertama, beri latar abu-abu pada baris tabel genap, dan ubah warna tombol saat di-hover.",
    hint: "Anak pertama, baris genap (kata atau rumus), lalu tanda yang menempelkan pseudo-class.",
    explain: "`:first-child` memilih anak pertama, `:nth-child(even)` atau `2n` memilih baris genap, dan pseudo-class ditempel dengan satu titik dua.",
  }, {
    title: "The right pseudo-class",
    prompt: "Make the first list item bold, give even table rows a grey background, and change the button color on hover.",
    hint: "The first child, even rows (a keyword or a formula), then the sign that attaches a pseudo-class.",
    explain: "`:first-child` picks the first child, `:nth-child(even)` or `2n` picks even rows, and a pseudo-class is attached with a single colon.",
  }),
  challenge("css-pseudo-03", "html", {
    starter: "<style>\n  /* first item crimson, last item gray, even items light background */\n</style>\n\n<ol>\n  <li>Rani</li>\n  <li>Budi</li>\n  <li>Siti</li>\n  <li>Andi</li>\n</ol>\n",
    solution: "<style>\n  li:first-child { color: crimson; }\n  li:last-child { color: gray; }\n  li:nth-child(even) { background: #f3f3f3; }\n</style>\n\n<ol>\n  <li>Rani</li>\n  <li>Budi</li>\n  <li>Siti</li>\n  <li>Andi</li>\n</ol>\n",
    checks: [
      { dom: { selector: "li:nth-of-type(1)", style: { color: "rgb(220, 20, 60)" } } },
      { dom: { selector: "li:nth-of-type(4)", style: { color: "rgb(128, 128, 128)" } } },
      { dom: { selector: "li:nth-of-type(2)", style: { "background-color": "rgb(243, 243, 243)" } } },
    ],
  }, {
    title: "Papan juara",
    prompt: "Tanpa class: item pertama `crimson`, item terakhir `gray`, dan item genap berlatar `#f3f3f3`.",
    hint: "`:first-child`, `:last-child`, dan `:nth-child(even)`.",
    tests: ["Juara pertama crimson", "Item terakhir abu-abu", "Item genap berlatar abu-abu muda"],
  }, {
    title: "Leaderboard",
    prompt: "No classes: first item `crimson`, last item `gray`, and even items on a `#f3f3f3` background.",
    hint: "`:first-child`, `:last-child` and `:nth-child(even)`.",
    tests: ["First place is crimson", "Last item is gray", "Even items have a light grey background"],
  }),

  quiz("css-pseudoel-01", 1, {
    title: "Lencana yang tidak muncul",
    prompt: "Kamu menulis `.baru::before { background: red; padding: 4px; }`, tapi lencananya tidak muncul. Kenapa?",
    hint: "Ada satu properti yang wajib untuk `::before` dan `::after`.",
    options: [
      ["`::before` hanya bekerja pada `img`", "Justru sebaliknya: tag kosong seperti `img` tidak mendukung `::before`."],
      ["Properti `content` belum ditulis", "Betul. Tanpa `content`, walaupun kosong (`content: \"\"`), pseudo-element tidak dibuat."],
      ["Harus memakai satu titik dua", "Satu titik dua masih diterima browser untuk `before`, jadi bukan itu masalahnya."],
      ["Warna merah tidak boleh dipakai", "Warna apa pun boleh."],
    ],
  }, {
    title: "The badge that won't show",
    prompt: "You wrote `.new::before { background: red; padding: 4px; }`, but the badge doesn't appear. Why?",
    hint: "There's one property `::before` and `::after` always need.",
    options: [
      ["`::before` only works on `img`", "It's the opposite: empty tags like `img` don't support `::before`."],
      ["The `content` property is missing", "Right. Without `content`, even an empty one (`content: \"\"`), the pseudo-element isn't created."],
      ["It must use a single colon", "Browsers still accept one colon for `before`, so that's not the problem."],
      ["Red isn't allowed", "Any color is allowed."],
    ],
  }),
  blank("css-pseudoel-02", "p::[[0]] {\n  font-size: 48px;\n  float: left;\n}\n.harga::[[1]] {\n  [[2]]: \" /porsi\";\n}", [["first-letter"], ["after"], ["content"]], {
    title: "Huruf besar dan akhiran",
    prompt: "Besarkan huruf pertama paragraf, lalu tambahkan teks \" /porsi\" setelah setiap harga.",
    hint: "Huruf pertama punya pseudo-element sendiri. Teks tambahan di akhir memakai pseudo-element setelah isi, dan teksnya ditaruh di satu properti khusus.",
    explain: "`::first-letter` menunjuk huruf pertama, `::after` menambah bagian di akhir isi, dan teksnya ditulis di `content`.",
  }, {
    title: "Drop cap and suffix",
    prompt: "Enlarge the paragraph's first letter, then add the text \" /porsi\" after every price.",
    hint: "The first letter has its own pseudo-element. Extra text at the end uses the after-content pseudo-element, and the text goes in one special property.",
    explain: "`::first-letter` points at the first letter, `::after` adds a part at the end, and the text goes in `content`.",
  }),
  arrange("css-pseudoel-03", [
    "h2::after {",
    "  content: \"\";",
    "  display: block;",
    "  width: 60px;",
    "  height: 4px;",
    "  background: orange;",
    "}",
  ], {
    title: "Garis di bawah judul",
    prompt: "Susun aturan yang membuat garis oranye 60 × 4 piksel di bawah setiap `h2`.",
    hint: "Selektor dengan pseudo-element dulu, lalu `content` kosong supaya garisnya ada, lalu `display: block` supaya ia turun ke baris baru.",
    explain: "`content: \"\"` membuat pseudo-element ada, `display: block` membuatnya punya lebar dan tinggi di baris sendiri.",
  }, {
    title: "A line under the heading",
    prompt: "Arrange the rule that draws a 60 × 4 pixel orange line under every `h2`.",
    hint: "The selector with the pseudo-element first, then an empty `content` so the line exists, then `display: block` so it drops to its own line.",
    explain: "`content: \"\"` makes the pseudo-element exist, and `display: block` gives it width and height on its own line.",
  }),

  // 03 Cascade
  quiz("css-spesifik-01", 2, {
    title: "Siapa yang menang?",
    prompt: "Elemen `<p id=\"a\" class=\"b\">` kena tiga aturan: `p { color: red }`, `.b { color: green }`, dan `#a { color: blue }`. Warna apa yang dipakai?",
    hint: "Bobot: id lebih besar dari class, class lebih besar dari tag.",
    options: [
      ["Merah", "Selektor tag punya bobot paling kecil."],
      ["Hijau", "Class kalah dari id."],
      ["Biru", "Betul. Selektor id punya bobot tertinggi di antara ketiganya."],
      ["Tidak ada, hasilnya error", "CSS tidak error, ia menghitung bobot lalu memilih satu."],
    ],
  }, {
    title: "Who wins?",
    prompt: "An element `<p id=\"a\" class=\"b\">` is hit by three rules: `p { color: red }`, `.b { color: green }` and `#a { color: blue }`. Which color is used?",
    hint: "Weight: id beats class, class beats tag.",
    options: [
      ["Red", "A tag selector has the lowest weight."],
      ["Green", "A class loses to an id."],
      ["Blue", "Right. The id selector has the highest weight of the three."],
      ["None, it's an error", "CSS doesn't error. It counts weight and picks one."],
    ],
  }),
  blank("css-spesifik-02", "/* weight as id-class-tag */\n#menu li.aktif a:hover { }\n/* = [[0]]-[[1]]-[[2]] */", [["1"], ["2"], ["2"]], {
    title: "Hitung bobotnya",
    prompt: "Hitung bobot selektor `#menu li.aktif a:hover` dalam urutan id-class-tag.",
    hint: "Pseudo-class (`:hover`) dihitung seperti class. Hitung juga dua tag.",
    explain: "Ada 1 id (`#menu`), 2 class (`.aktif` dan `:hover`), dan 2 tag (`li` dan `a`), jadi 1-2-2.",
  }, {
    title: "Count the weight",
    prompt: "Work out the weight of `#menu li.aktif a:hover` as id-class-tag.",
    hint: "A pseudo-class (`:hover`) counts like a class. Don't forget the two tags.",
    explain: "There is 1 id (`#menu`), 2 classes (`.aktif` and `:hover`) and 2 tags (`li` and `a`), so 1-2-2.",
  }),
  challenge("css-spesifik-03", "html", {
    starter: "<style>\n  .kartu p { color: gray; }\n  /* make .penting red, without !important */\n</style>\n\n<div class=\"kartu\">\n  <p>Biasa</p>\n  <p class=\"penting\">Penting</p>\n</div>\n",
    solution: "<style>\n  .kartu p { color: gray; }\n  .kartu p.penting { color: red; }\n</style>\n\n<div class=\"kartu\">\n  <p>Biasa</p>\n  <p class=\"penting\">Penting</p>\n</div>\n",
    checks: [
      { dom: { selector: "p.penting", style: { color: "rgb(255, 0, 0)" } } },
      { dom: { selector: "p:nth-of-type(1)", style: { color: "rgb(128, 128, 128)" } } },
      { dom: { selector: "p.penting", text: "Penting" } },
    ],
  }, {
    title: "Kalahkan tanpa !important",
    prompt: "Buat paragraf `.penting` berwarna `red` tanpa `!important`. Paragraf lain tetap abu-abu.",
    hint: "Tulis selektor yang bobotnya lebih besar dari `.kartu p`.",
    tests: ["Paragraf penting merah", "Paragraf biasa tetap abu-abu", "Teks paragraf tidak berubah"],
  }, {
    title: "Win without !important",
    prompt: "Make the `.penting` paragraph `red` without `!important`. The other paragraph stays gray.",
    hint: "Write a selector heavier than `.kartu p`.",
    tests: ["Important paragraph is red", "The plain paragraph stays gray", "The paragraph text is unchanged"],
  }),

  quiz("css-cascade-01", 1, {
    title: "Yang ikut turun",
    prompt: "Kamu menulis `body { color: teal; border: 1px solid; }`. Apa yang terjadi pada `<p>` di dalamnya?",
    hint: "Tidak semua properti diwariskan.",
    options: [
      ["Teks dan border `p` ikut berubah", "Border tidak diwariskan."],
      ["Teks `p` jadi teal, border tidak ikut", "Betul. `color` diwariskan, `border` tidak."],
      ["Tidak ada yang ikut", "`color` termasuk properti yang diwariskan."],
      ["Border ikut, teks tidak", "Kebalikannya."],
    ],
  }, {
    title: "What passes down",
    prompt: "You write `body { color: teal; border: 1px solid; }`. What happens to a `<p>` inside?",
    hint: "Not every property is inherited.",
    options: [
      ["Both its text and border change", "Border isn't inherited."],
      ["Its text turns teal, the border doesn't follow", "Right. `color` is inherited, `border` isn't."],
      ["Nothing follows", "`color` is one of the inherited properties."],
      ["The border follows, the text doesn't", "It's the other way round."],
    ],
  }),
  blank("css-cascade-02", "button {\n  font-family: [[0]];\n  color: [[1]];\n}\n.reset { margin: [[2]]; }", [["inherit"], ["inherit"], ["initial", "unset"]], {
    title: "Kata kunci warisan",
    prompt: "Buat tombol memakai font dan warna induknya, dan kembalikan margin `.reset` ke nilai awal bawaan CSS.",
    hint: "Satu kata kunci mengambil nilai dari induk, satu lagi mengembalikan ke nilai awal.",
    explain: "`inherit` mengambil nilai dari induk, `initial` mengembalikan ke nilai awal CSS (margin: 0).",
  }, {
    title: "Inheritance keywords",
    prompt: "Make the button use its parent's font and color, and reset `.reset`'s margin to CSS's initial value.",
    hint: "One keyword takes the parent's value, another goes back to the initial one.",
    explain: "`inherit` takes the parent's value, `initial` goes back to the CSS initial value (margin: 0).",
  }),
  challenge("css-cascade-03", "html", {
    starter: "<style>\n  /* set teal text and 20px size once on .wadah; make the link inherit the color */\n</style>\n\n<div class=\"wadah\">\n  <p>Halo <strong>Rani</strong></p>\n  <a href=\"#\">Lihat profil</a>\n</div>\n",
    solution: "<style>\n  .wadah { color: teal; font-size: 20px; }\n  a { color: inherit; }\n</style>\n\n<div class=\"wadah\">\n  <p>Halo <strong>Rani</strong></p>\n  <a href=\"#\">Lihat profil</a>\n</div>\n",
    checks: [
      { dom: { selector: "p", style: { "font-size": "20px" } } },
      { dom: { selector: "strong", style: { color: "rgb(0, 128, 128)" } } },
      { dom: { selector: "a", style: { color: "rgb(0, 128, 128)" } } },
    ],
  }, {
    title: "Atur sekali, turun ke semua",
    prompt: "Beri `.wadah` warna `teal` dan ukuran `20px`. Link biasanya punya warna sendiri, jadi paksa ia mewarisi warna induk.",
    hint: "Warisan mengurus `p` dan `strong`. Untuk `a`, pakai kata kunci `inherit`.",
    tests: ["Paragraf berukuran 20px", "Teks tebal berwarna teal", "Link berwarna teal"],
  }, {
    title: "Set once, flows down",
    prompt: "Give `.wadah` the color `teal` and size `20px`. Links normally have their own color, so force it to inherit the parent's.",
    hint: "Inheritance handles `p` and `strong`. For `a`, use the `inherit` keyword.",
    tests: ["The paragraph is 20px", "The bold text is teal", "The link is teal"],
  }),

  // 04 Warna dan unit
  quiz("css-warna-01", 0, {
    title: "Warna setengah bening",
    prompt: "Kamu mau latar hitam yang setengah transparan, tapi teks di dalamnya tetap jelas. Mana yang tepat?",
    hint: "`opacity` mempengaruhi seluruh elemen termasuk isinya.",
    options: [
      ["`background: rgb(0 0 0 / 0.5)`", "Betul. Alpha hanya pada warna latar, teks tetap solid."],
      ["`opacity: 0.5` pada elemen", "Teks di dalamnya ikut pudar."],
      ["`color: transparent`", "Itu membuat teks tidak terlihat."],
      ["`background: #000000`", "Itu hitam penuh, tidak transparan."],
    ],
  }, {
    title: "Half-see-through color",
    prompt: "You want a half-transparent black background while the text inside stays clear. Which is right?",
    hint: "`opacity` affects the whole element, content included.",
    options: [
      ["`background: rgb(0 0 0 / 0.5)`", "Right. Alpha applies only to the background color; text stays solid."],
      ["`opacity: 0.5` on the element", "The text inside fades too."],
      ["`color: transparent`", "That makes the text invisible."],
      ["`background: #000000`", "That's solid black, not transparent."],
    ],
  }),
  blank("css-warna-02", "a { color: #ff0000; }\nb { color: rgb([[0]] 0 0); }\ni { color: hsl([[1]] 100% 50%); }\nu { color: rgb(0 0 0 / [[2]]); }", [["255"], ["240"], ["0.5", ".5", "50%"]], {
    title: "Tiga cara menulis warna",
    prompt: "Buat `b` merah, `i` biru (hue 240), dan `u` hitam setengah transparan.",
    hint: "Merah penuh adalah 255 pada kanal pertama. Biru ada di hue 240. Setengah transparan adalah 0.5.",
    explain: "`rgb(255 0 0)` adalah merah, `hsl(240 100% 50%)` adalah biru, dan alpha `0.5` berarti setengah transparan.",
  }, {
    title: "Three ways to write color",
    prompt: "Make `b` red, `i` blue (hue 240), and `u` half-transparent black.",
    hint: "Full red is 255 on the first channel. Blue sits at hue 240. Half transparent is 0.5.",
    explain: "`rgb(255 0 0)` is red, `hsl(240 100% 50%)` is blue, and alpha `0.5` means half transparent.",
  }),
  challenge("css-warna-03", "html", {
    starter: "<style>\n  /* .a: background #1e90ff  |  .b: text color rgb(255 165 0)  |  .c: black background at 50% alpha */\n  div { padding: 12px; margin-bottom: 8px; }\n</style>\n\n<div class=\"a\">A</div>\n<div class=\"b\">B</div>\n<div class=\"c\">C</div>\n",
    solution: "<style>\n  .a { background: #1e90ff; }\n  .b { color: rgb(255 165 0); }\n  .c { background: rgb(0 0 0 / 0.5); }\n  div { padding: 12px; margin-bottom: 8px; }\n</style>\n\n<div class=\"a\">A</div>\n<div class=\"b\">B</div>\n<div class=\"c\">C</div>\n",
    checks: [
      { dom: { selector: ".a", style: { "background-color": "rgb(30, 144, 255)" } } },
      { dom: { selector: ".b", style: { color: "rgb(255, 165, 0)" } } },
      { dom: { selector: ".c", style: { "background-color": "rgba(0, 0, 0, 0.5)" } } },
    ],
  }, {
    title: "Tiga kotak warna",
    prompt: "`.a` berlatar hex `#1e90ff`, `.b` bertulisan `rgb(255 165 0)`, dan `.c` berlatar hitam dengan alpha 0.5.",
    hint: "Untuk alpha, tambahkan `/ 0.5` di dalam `rgb()`.",
    tests: ["A berlatar biru hex", "B bertulisan oranye", "C hitam setengah transparan"],
  }, {
    title: "Three color boxes",
    prompt: "`.a` has the hex background `#1e90ff`, `.b` has `rgb(255 165 0)` text, and `.c` has a black background with alpha 0.5.",
    hint: "For alpha, add `/ 0.5` inside `rgb()`.",
    tests: ["A has the blue hex background", "B has orange text", "C is half-transparent black"],
  }),

  quiz("css-unit-01", 3, {
    title: "Unit yang ikut root",
    prompt: "Ukuran huruf `html` adalah 16px. Berapa piksel `font-size: 1.5rem` pada elemen mana pun?",
    hint: "`rem` selalu mengacu ke ukuran huruf elemen akar.",
    options: [
      ["16px", "Itu nilai 1rem, bukan 1.5rem."],
      ["1.5px", "`rem` bukan piksel."],
      ["32px", "Itu 2rem."],
      ["24px", "Betul. 1.5 kali 16px."],
    ],
  }, {
    title: "The root-following unit",
    prompt: "The `html` font size is 16px. How many pixels is `font-size: 1.5rem` on any element?",
    hint: "`rem` always refers to the root element's font size.",
    options: [
      ["16px", "That's 1rem, not 1.5rem."],
      ["1.5px", "`rem` isn't pixels."],
      ["32px", "That would be 2rem."],
      ["24px", "Right. 1.5 times 16px."],
    ],
  }),
  blank("css-unit-02", ".hero {\n  min-height: 100[[0]];\n  width: calc(100% [[1]] 40px);\n  font-size: [[2]](1rem, 2vw, 2rem);\n}", [["vh"], ["-"], ["clamp"]], {
    title: "Menghitung ukuran",
    prompt: "Buat hero setinggi layar, selebar wadah dikurangi 40px, dengan huruf yang membesar mengikuti layar tapi dibatasi.",
    hint: "Tinggi layar memakai unit viewport. Pengurangan memakai satu tanda. Fungsi yang menerima minimum, ideal, dan maksimum.",
    explain: "`100vh` adalah tinggi layar, `calc(100% - 40px)` mengurangi, dan `clamp(min, ideal, max)` membatasi ukuran.",
  }, {
    title: "Computing sizes",
    prompt: "Make the hero as tall as the screen, as wide as the container minus 40px, with text that grows with the screen but is capped.",
    hint: "Screen height uses a viewport unit. Subtraction uses one sign. The function takes a minimum, an ideal and a maximum.",
    explain: "`100vh` is the screen height, `calc(100% - 40px)` subtracts, and `clamp(min, ideal, max)` limits the size.",
  }),
  challenge("css-unit-03", "html", {
    starter: "<style>\n  /* .a: width 20rem  |  .b: width calc(100px + 2rem)  |  .c: font-size 1.5rem */\n  div { background: #e9f5f2; margin-bottom: 8px; }\n</style>\n\n<div class=\"a\">A</div>\n<div class=\"b\">B</div>\n<div class=\"c\">C</div>\n",
    solution: "<style>\n  .a { width: 20rem; }\n  .b { width: calc(100px + 2rem); }\n  .c { font-size: 1.5rem; }\n  div { background: #e9f5f2; margin-bottom: 8px; }\n</style>\n\n<div class=\"a\">A</div>\n<div class=\"b\">B</div>\n<div class=\"c\">C</div>\n",
    checks: [
      { dom: { selector: ".a", style: { width: "320px" } } },
      { dom: { selector: ".b", style: { width: "132px" } } },
      { dom: { selector: ".c", style: { "font-size": "24px" } } },
    ],
  }, {
    title: "Unit dan calc",
    prompt: "`.a` lebarnya `20rem`, `.b` lebarnya `calc(100px + 2rem)`, dan `.c` berukuran huruf `1.5rem`.",
    hint: "Ingat 1rem = 16px, jadi hasilnya 320px, 132px, dan 24px.",
    tests: ["A selebar 320px", "B selebar 132px", "C berhuruf 24px"],
  }, {
    title: "Units and calc",
    prompt: "`.a` is `20rem` wide, `.b` is `calc(100px + 2rem)` wide, and `.c` has a `1.5rem` font size.",
    hint: "Remember 1rem = 16px, so the results are 320px, 132px and 24px.",
    tests: ["A is 320px wide", "B is 132px wide", "C has 24px text"],
  }),

  // 05 Box model
  quiz("css-box-01", 2, {
    title: "Urutan lapisan",
    prompt: "Dari dalam ke luar, urutan lapisan kotak CSS yang benar adalah...",
    hint: "Bayangkan foto: gambar, bingkai dalam, bingkai luar, jarak ke dinding.",
    options: [
      ["margin, border, padding, content", "Itu urutan dari luar ke dalam."],
      ["content, margin, padding, border", "Margin adalah lapisan paling luar."],
      ["content, padding, border, margin", "Betul."],
      ["padding, content, margin, border", "Content selalu di pusat."],
    ],
  }, {
    title: "Layer order",
    prompt: "From the inside out, the correct order of the CSS box layers is...",
    hint: "Picture a framed photo: picture, inner mat, frame, distance to the wall.",
    options: [
      ["margin, border, padding, content", "That's the order from outside in."],
      ["content, margin, padding, border", "Margin is the outermost layer."],
      ["content, padding, border, margin", "Right."],
      ["padding, content, margin, border", "Content is always at the center."],
    ],
  }),
  blank("css-box-02", ".kartu {\n  margin: [[0]] auto;\n  padding: [[1]]px [[2]]px;\n}", [["0"], ["8"], ["16"]], {
    title: "Shorthand dua nilai",
    prompt: "Tengahkan kartu (atas-bawah 0) dan beri padding 8px untuk atas-bawah serta 16px untuk kiri-kanan.",
    hint: "Dua nilai berarti atas-bawah lalu kiri-kanan.",
    explain: "`margin: 0 auto` menengahkan, dan `padding: 8px 16px` memberi 8px atas-bawah serta 16px kiri-kanan.",
  }, {
    title: "Two-value shorthand",
    prompt: "Center the card (top and bottom 0) and give padding of 8px top and bottom, 16px left and right.",
    hint: "Two values mean top-bottom then left-right.",
    explain: "`margin: 0 auto` centers, and `padding: 8px 16px` gives 8px top-bottom and 16px left-right.",
  }),
  challenge("css-box-03", "html", {
    starter: "<style>\n  /* .kartu: padding 16px, border 2px solid teal, margin-bottom 20px */\n</style>\n\n<div class=\"kartu\">Nasi goreng</div>\n<div class=\"kartu\">Mie ayam</div>\n",
    solution: "<style>\n  .kartu { padding: 16px; border: 2px solid teal; margin-bottom: 20px; }\n</style>\n\n<div class=\"kartu\">Nasi goreng</div>\n<div class=\"kartu\">Mie ayam</div>\n",
    checks: [
      { dom: { selector: ".kartu", style: { "padding-top": "16px" } } },
      { dom: { selector: ".kartu", style: { "border-top-width": "2px" } } },
      { dom: { selector: ".kartu", style: { "margin-bottom": "20px" } } },
    ],
  }, {
    title: "Kartu menu",
    prompt: "Beri `.kartu` padding `16px`, border `2px solid teal`, dan margin bawah `20px`.",
    hint: "Tiga properti: `padding`, `border`, `margin-bottom`.",
    tests: ["Padding 16px", "Border 2px", "Margin bawah 20px"],
  }, {
    title: "Menu card",
    prompt: "Give `.kartu` a `16px` padding, a `2px solid teal` border, and a `20px` bottom margin.",
    hint: "Three properties: `padding`, `border`, `margin-bottom`.",
    tests: ["Padding 16px", "Border 2px", "Bottom margin 20px"],
  }),

  quiz("css-sizing-01", 1, {
    title: "Lebar sebenarnya",
    prompt: "Kotak `box-sizing: border-box; width: 200px; padding: 20px; border: 2px solid`. Berapa lebar totalnya di layar?",
    hint: "Pada `border-box`, width sudah termasuk padding dan border.",
    options: [
      ["244px", "Itu hitungan `content-box`."],
      ["200px", "Betul. Content-nya yang menyusut."],
      ["240px", "Border juga sudah termasuk."],
      ["222px", "Padding dihitung dua sisi dan sudah termasuk."],
    ],
  }, {
    title: "The real width",
    prompt: "A box with `box-sizing: border-box; width: 200px; padding: 20px; border: 2px solid`. How wide is it on screen?",
    hint: "With `border-box`, width already includes padding and border.",
    options: [
      ["244px", "That's the `content-box` math."],
      ["200px", "Right. The content is what shrinks."],
      ["240px", "The border is already included too."],
      ["222px", "Padding counts on both sides and is already included."],
    ],
  }),
  blank("css-sizing-02", "*, *::before, *::after {\n  [[0]]: [[1]];\n}\nimg { [[2]]-width: 100%; height: auto; }", [["box-sizing"], ["border-box"], ["max"]], {
    title: "Reset yang umum",
    prompt: "Lengkapi reset standar: semua kotak memakai border-box dan gambar tidak pernah lebih lebar dari wadahnya.",
    hint: "Nama properti, nilainya, lalu batas lebar maksimum.",
    explain: "`box-sizing: border-box` untuk hitungan yang masuk akal, dan `max-width: 100%` membatasi gambar.",
  }, {
    title: "A common reset",
    prompt: "Complete the standard reset: every box uses border-box and images are never wider than their container.",
    hint: "The property name, its value, then the maximum-width limit.",
    explain: "`box-sizing: border-box` for sane math, and `max-width: 100%` caps images.",
  }),
  challenge("css-sizing-03", "html", {
    starter: "<style>\n  .baris { width: 400px; overflow: hidden; }\n  /* .kolom: 50% wide, padding 16px, border-box, floated left */\n  /* .catatan: hide overflowing content */\n  .catatan { height: 40px; width: 150px; }\n</style>\n\n<div class=\"baris\">\n  <div class=\"kolom\">Kiri</div>\n  <div class=\"kolom\">Kanan</div>\n</div>\n<div class=\"catatan\">Catatan panjang sekali yang tidak muat di kotak kecil ini sehingga meluber keluar.</div>\n",
    solution: "<style>\n  .baris { width: 400px; overflow: hidden; }\n  .kolom { width: 50%; padding: 16px; box-sizing: border-box; float: left; }\n  .catatan { height: 40px; width: 150px; overflow: hidden; }\n</style>\n\n<div class=\"baris\">\n  <div class=\"kolom\">Kiri</div>\n  <div class=\"kolom\">Kanan</div>\n</div>\n<div class=\"catatan\">Catatan panjang sekali yang tidak muat di kotak kecil ini sehingga meluber keluar.</div>\n",
    checks: [
      { dom: { selector: ".kolom", style: { "box-sizing": "border-box" } } },
      { dom: { selector: ".kolom", style: { width: "200px" } } },
      { dom: { selector: ".catatan", style: { overflow: "hidden" } } },
    ],
  }, {
    title: "Dua kolom rapi",
    prompt: "Buat `.kolom` selebar `50%`, `padding: 16px`, `box-sizing: border-box`, dan `float: left`. Lalu potong isi `.catatan` yang meluber.",
    hint: "Dengan border-box, dua kolom 50% muat berdampingan. Untuk meluber, pakai `overflow`.",
    tests: ["Kolom memakai border-box", "Kolom selebar 200px", "Catatan memotong isi yang meluber"],
  }, {
    title: "Two tidy columns",
    prompt: "Make `.kolom` `50%` wide with `padding: 16px`, `box-sizing: border-box` and `float: left`. Then clip the overflowing content of `.catatan`.",
    hint: "With border-box, two 50% columns fit side by side. For overflow, use `overflow`.",
    tests: ["Columns use border-box", "Columns are 200px wide", "The note clips overflowing content"],
  }),

  // 06 Teks dan font
  quiz("css-font-01", 0, {
    title: "Daftar cadangan",
    prompt: "Kenapa `font-family: 'Poppins', sans-serif` diakhiri `sans-serif`?",
    hint: "Bagaimana kalau font pertama gagal dimuat?",
    options: [
      ["Cadangan: kalau Poppins tidak tersedia, browser memakai font sans-serif bawaan", "Betul. Browser mencoba dari kiri ke kanan."],
      ["Supaya huruf jadi lebih tebal", "Ketebalan diatur `font-weight`."],
      ["Supaya Poppins dipasang otomatis", "Font harus dimuat lewat link atau `@font-face`."],
      ["Itu hanya komentar", "Itu bagian nilai yang dibaca browser."],
    ],
  }, {
    title: "The fallback list",
    prompt: "Why does `font-family: 'Poppins', sans-serif` end with `sans-serif`?",
    hint: "What if the first font fails to load?",
    options: [
      ["A fallback: if Poppins isn't available, the browser uses its default sans-serif font", "Right. The browser tries them left to right."],
      ["To make the text bolder", "Weight is controlled by `font-weight`."],
      ["So Poppins installs itself", "A font must be loaded through a link or `@font-face`."],
      ["It's just a comment", "It's part of the value the browser reads."],
    ],
  }),
  blank("css-font-02", "body {\n  font-family: 'Poppins', [[0]];\n  font-weight: [[1]];\n  line-height: [[2]];\n}", [["sans-serif"], ["bold", "700"], ["1.6", "1.5", "1.7"]], {
    title: "Teks yang nyaman dibaca",
    prompt: "Beri font cadangan sans-serif, buat teks tebal, dan beri jarak baris tanpa satuan sekitar 1.6.",
    hint: "Jenis cadangan, kata untuk tebal, lalu angka tanpa satuan.",
    explain: "`sans-serif` jadi cadangan, `bold` (700) menebalkan, dan `line-height: 1.6` memberi ruang napas.",
  }, {
    title: "Comfortable text",
    prompt: "Add a sans-serif fallback font, make the text bold, and set a unitless line spacing of about 1.6.",
    hint: "The fallback kind, the word for bold, then a unitless number.",
    explain: "`sans-serif` is the fallback, `bold` (700) thickens, and `line-height: 1.6` gives breathing room.",
  }),
  challenge("css-font-03", "html", {
    starter: "<style>\n  /* h1: 32px, bold, italic  |  p: 16px with line-height 1.75 */\n</style>\n\n<h1>Warung Bu Rani</h1>\n<p>Masakan rumahan setiap hari, buka dari pagi sampai malam.</p>\n",
    solution: "<style>\n  h1 { font-size: 32px; font-weight: 700; font-style: italic; }\n  p { font-size: 16px; line-height: 1.75; }\n</style>\n\n<h1>Warung Bu Rani</h1>\n<p>Masakan rumahan setiap hari, buka dari pagi sampai malam.</p>\n",
    checks: [
      { dom: { selector: "h1", style: { "font-size": "32px", "font-weight": "700" } } },
      { dom: { selector: "h1", style: { "font-style": "italic" } } },
      { dom: { selector: "p", style: { "line-height": "28px" } } },
    ],
  }, {
    title: "Judul dan paragraf",
    prompt: "`h1` berukuran `32px`, tebal, dan miring. `p` berukuran `16px` dengan `line-height: 1.75`.",
    hint: "Tebal adalah `font-weight: 700`, miring adalah `font-style: italic`.",
    tests: ["Judul 32px dan tebal", "Judul miring", "Jarak baris paragraf 28px"],
  }, {
    title: "Heading and paragraph",
    prompt: "`h1` is `32px`, bold and italic. `p` is `16px` with `line-height: 1.75`.",
    hint: "Bold is `font-weight: 700`, italic is `font-style: italic`.",
    tests: ["Heading is 32px and bold", "Heading is italic", "Paragraph line height is 28px"],
  }),

  quiz("css-teks-01", 2, {
    title: "Memotong dengan titik tiga",
    prompt: "Kamu mau satu baris teks yang terlalu panjang berakhir dengan \"...\". Tiga properti yang dibutuhkan adalah...",
    hint: "Satu mencegah pindah baris, satu memotong, satu memasang titik tiga.",
    options: [
      ["`text-align`, `text-shadow`, `letter-spacing`", "Tidak ada hubungannya dengan pemotongan."],
      ["`text-transform`, `word-spacing`, `overflow-y`", "Tidak menghasilkan titik tiga."],
      ["`white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`", "Betul."],
      ["`line-height`, `font-size`, `color`", "Hanya mengatur tampilan teks."],
    ],
  }, {
    title: "Cutting with three dots",
    prompt: "You want one overly long line of text to end with \"...\". The three properties you need are...",
    hint: "One stops wrapping, one clips, one adds the dots.",
    options: [
      ["`text-align`, `text-shadow`, `letter-spacing`", "Nothing to do with truncation."],
      ["`text-transform`, `word-spacing`, `overflow-y`", "Doesn't produce the dots."],
      ["`white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`", "Right."],
      ["`line-height`, `font-size`, `color`", "They only change how text looks."],
    ],
  }),
  blank("css-teks-02", "h1 {\n  text-align: [[0]];\n  text-transform: [[1]];\n}\na { text-decoration: [[2]]; }", [["center"], ["uppercase"], ["none"]], {
    title: "Gaya teks",
    prompt: "Tengahkan judul, ubah jadi huruf kapital semua, dan hapus garis bawah link.",
    hint: "Tiga kata kunci sederhana.",
    explain: "`center`, `uppercase`, dan `none` adalah nilai-nilai yang dipakai.",
  }, {
    title: "Text styles",
    prompt: "Center the heading, make it all capitals, and remove the underline from links.",
    hint: "Three simple keywords.",
    explain: "`center`, `uppercase` and `none` are the values used.",
  }),
  challenge("css-teks-03", "html", {
    starter: "<style>\n  /* h1: centered  |  .label: uppercase  |  a: no underline */\n</style>\n\n<h1>Menu Hari Ini</h1>\n<p class=\"label\">spesial</p>\n<a href=\"#\">Pesan sekarang</a>\n",
    solution: "<style>\n  h1 { text-align: center; }\n  .label { text-transform: uppercase; }\n  a { text-decoration: none; }\n</style>\n\n<h1>Menu Hari Ini</h1>\n<p class=\"label\">spesial</p>\n<a href=\"#\">Pesan sekarang</a>\n",
    checks: [
      { dom: { selector: "h1", style: { "text-align": "center" } } },
      { dom: { selector: ".label", style: { "text-transform": "uppercase" } } },
      { dom: { selector: "a", style: { "text-decoration-line": "none" } } },
    ],
  }, {
    title: "Rapikan tulisan",
    prompt: "Tengahkan `h1`, jadikan `.label` huruf kapital semua, dan hilangkan garis bawah `a`.",
    hint: "`text-align`, `text-transform`, dan `text-decoration`.",
    tests: ["Judul rata tengah", "Label kapital", "Link tanpa garis bawah"],
  }, {
    title: "Tidy the writing",
    prompt: "Center the `h1`, make `.label` all capitals, and remove the underline from `a`.",
    hint: "`text-align`, `text-transform` and `text-decoration`.",
    tests: ["Heading is centered", "Label is uppercase", "Link has no underline"],
  }),

  // 07 Background dan border
  quiz("css-bg-01", 3, {
    title: "Gambar memenuhi kotak",
    prompt: "Gambar latar harus menutupi seluruh kotak walau sebagian terpotong, tanpa berulang. Nilai yang tepat?",
    hint: "Satu nilai `background-size`, satu `background-repeat`.",
    options: [
      ["`background-size: contain; background-repeat: repeat`", "`contain` memuat seluruh gambar, bisa menyisakan ruang kosong, dan `repeat` mengulang."],
      ["`background-size: 100px; background-repeat: repeat-x`", "Ukuran tetap dan masih berulang."],
      ["`background-size: auto; background-repeat: space`", "Tidak menjamin menutupi."],
      ["`background-size: cover; background-repeat: no-repeat`", "Betul."],
    ],
  }, {
    title: "Image fills the box",
    prompt: "A background image must cover the whole box even if parts are cropped, without repeating. Which values?",
    hint: "One `background-size` value, one `background-repeat` value.",
    options: [
      ["`background-size: contain; background-repeat: repeat`", "`contain` fits the whole image, can leave gaps, and `repeat` tiles."],
      ["`background-size: 100px; background-repeat: repeat-x`", "A fixed size that still repeats."],
      ["`background-size: auto; background-repeat: space`", "Doesn't guarantee coverage."],
      ["`background-size: cover; background-repeat: no-repeat`", "Right."],
    ],
  }),
  blank("css-bg-02", ".hero {\n  background: [[0]]-gradient(to right, teal, navy);\n  background-size: [[1]];\n  background-repeat: [[2]];\n}", [["linear"], ["cover"], ["no-repeat"]], {
    title: "Gradient dan ukuran",
    prompt: "Buat gradient lurus dari kiri ke kanan, ukuran menutupi kotak, dan tidak berulang.",
    hint: "Gradient lurus, ukuran yang menutupi, dan pengulangan dimatikan.",
    explain: "`linear-gradient`, `cover`, dan `no-repeat`.",
  }, {
    title: "Gradient and size",
    prompt: "Make a straight left-to-right gradient that covers the box and doesn't repeat.",
    hint: "A straight gradient, the covering size, and repeating switched off.",
    explain: "`linear-gradient`, `cover` and `no-repeat`.",
  }),
  challenge("css-bg-03", "html", {
    starter: "<style>\n  /* .hero: background #264653, white text, at least 200px tall, padding 24px */\n</style>\n\n<div class=\"hero\">\n  <h1>Selamat datang</h1>\n</div>\n",
    solution: "<style>\n  .hero { background: #264653; color: white; min-height: 200px; padding: 24px; }\n</style>\n\n<div class=\"hero\">\n  <h1>Selamat datang</h1>\n</div>\n",
    checks: [
      { dom: { selector: ".hero", style: { "background-color": "rgb(38, 70, 83)" } } },
      { dom: { selector: ".hero", style: { color: "rgb(255, 255, 255)" } } },
      { dom: { selector: ".hero", style: { "min-height": "200px" } } },
    ],
  }, {
    title: "Bagian hero",
    prompt: "`.hero` berlatar `#264653`, teks `white`, tinggi minimal `200px`, dan padding `24px`.",
    hint: "Pakai `min-height`, bukan `height`, supaya bisa tumbuh.",
    tests: ["Latar gelap", "Teks putih", "Tinggi minimal 200px"],
  }, {
    title: "The hero section",
    prompt: "`.hero` has a `#264653` background, `white` text, a `200px` minimum height, and `24px` padding.",
    hint: "Use `min-height`, not `height`, so it can grow.",
    tests: ["Dark background", "White text", "Minimum height 200px"],
  }),

  quiz("css-border-01", 0, {
    title: "Jadi lingkaran",
    prompt: "Gambar `100px x 100px` mau dijadikan lingkaran sempurna. Cara paling sederhana?",
    hint: "Persentase pada radius mengikuti ukuran kotak.",
    options: [
      ["`border-radius: 50%`", "Betul. Setengah ukuran kotak di tiap sudut menjadi lingkaran."],
      ["`border: 50%`", "Itu bukan nilai border yang valid."],
      ["`border-radius: 0`", "Itu membuat sudut tajam."],
      ["`outline: round`", "Outline tidak membulatkan kotak."],
    ],
  }, {
    title: "Make it a circle",
    prompt: "A `100px x 100px` image should become a perfect circle. The simplest way?",
    hint: "A percentage on the radius follows the box size.",
    options: [
      ["`border-radius: 50%`", "Right. Half the box size on each corner makes a circle."],
      ["`border: 50%`", "That isn't a valid border value."],
      ["`border-radius: 0`", "That gives sharp corners."],
      ["`outline: round`", "Outline doesn't round a box."],
    ],
  }),
  blank("css-border-02", ".kartu {\n  border: 2px [[0]] teal;\n  border-radius: [[1]]px;\n  box-shadow: 0 4px [[2]]px rgba(0, 0, 0, 0.2);\n}", [["solid"], ["12"], ["8"]], {
    title: "Kartu bergaya",
    prompt: "Border garis tegas, sudut membulat 12px, dan bayangan dengan blur 8px.",
    hint: "Garis tegas adalah `solid`. Angka kedua bayangan adalah blur.",
    explain: "`solid` untuk garis penuh, `12` untuk radius, dan `8` untuk blur bayangan.",
  }, {
    title: "A styled card",
    prompt: "A solid border, 12px rounded corners, and a shadow with an 8px blur.",
    hint: "A plain line is `solid`. The second length in the shadow is the blur.",
    explain: "`solid` for a plain line, `12` for the radius, and `8` for the shadow blur.",
  }),
  challenge("css-border-03", "html", {
    starter: "<style>\n  /* .kartu: 2px solid border, 12px radius  |  .avatar: 80x80 circle */\n</style>\n\n<div class=\"kartu\">Menu spesial</div>\n<div class=\"avatar\" style=\"background: teal\"></div>\n",
    solution: "<style>\n  .kartu { border: 2px solid gray; border-radius: 12px; }\n  .avatar { width: 80px; height: 80px; border-radius: 50%; }\n</style>\n\n<div class=\"kartu\">Menu spesial</div>\n<div class=\"avatar\" style=\"background: teal\"></div>\n",
    checks: [
      { dom: { selector: ".kartu", style: { "border-top-width": "2px" } } },
      { dom: { selector: ".kartu", style: { "border-top-left-radius": "12px" } } },
      { dom: { selector: ".avatar", style: { "border-top-left-radius": "50%", width: "80px" } } },
    ],
  }, {
    title: "Kartu dan avatar",
    prompt: "`.kartu` berborder `2px solid` dengan sudut `12px`. `.avatar` berukuran `80px` kali `80px` dan berbentuk lingkaran.",
    hint: "Lingkaran adalah kotak sama sisi dengan `border-radius: 50%`.",
    tests: ["Kartu berborder 2px", "Sudut kartu 12px", "Avatar bulat 80px"],
  }, {
    title: "Card and avatar",
    prompt: "`.kartu` has a `2px solid` border with `12px` corners. `.avatar` is `80px` by `80px` and circular.",
    hint: "A circle is a square box with `border-radius: 50%`.",
    tests: ["Card has a 2px border", "Card corners are 12px", "Avatar is a round 80px"],
  }),

  // 08 Display dan position
  quiz("css-display-01", 1, {
    title: "Elemen yang abai ukuran",
    prompt: "Kamu memberi `width: 200px` pada `<span>`, tapi tidak ada yang berubah. Kenapa?",
    hint: "Span adalah elemen inline.",
    options: [
      ["Span tidak boleh diberi lebar", "Boleh, tapi ada syaratnya."],
      ["Elemen inline mengabaikan width dan height; ubah jadi `inline-block` atau `block`", "Betul."],
      ["Harus memakai satuan `rem`", "Satuan tidak menjadi masalah."],
      ["Harus ditambah `float`", "Tidak perlu, cukup ubah `display`."],
    ],
  }, {
    title: "The element that ignores size",
    prompt: "You give a `<span>` `width: 200px`, but nothing changes. Why?",
    hint: "A span is an inline element.",
    options: [
      ["Spans can't have a width", "They can, with a condition."],
      ["Inline elements ignore width and height; switch to `inline-block` or `block`", "Right."],
      ["It must use `rem` units", "The unit isn't the problem."],
      ["You must add `float`", "Not needed, just change `display`."],
    ],
  }),
  blank("css-display-02", "span.lencana { display: [[0]]; width: 80px; }\n.sembunyi { display: [[1]]; }\n.samar { visibility: [[2]]; }", [["inline-block"], ["none"], ["hidden"]], {
    title: "Mengatur display",
    prompt: "Beri `span` ukuran tapi tetap sebaris, hilangkan `.sembunyi` sepenuhnya, dan buat `.samar` tak terlihat tetapi tetap memakan tempat.",
    hint: "Tiga nilai berbeda: satu menggabungkan sifat inline dan block, satu menghapus dari tata letak, satu hanya menyembunyikan.",
    explain: "`inline-block` sebaris tapi punya ukuran, `display: none` menghapus elemen dari layout, `visibility: hidden` hanya menyembunyikan.",
  }, {
    title: "Setting display",
    prompt: "Give the `span` a size while staying in line, remove `.sembunyi` entirely, and make `.samar` invisible but still taking up space.",
    hint: "Three different values: one mixes inline and block traits, one removes from layout, one only hides.",
    explain: "`inline-block` stays inline but has a size, `display: none` removes the element from layout, `visibility: hidden` only hides it.",
  }),
  challenge("css-display-03", "html", {
    starter: "<style>\n  /* .tag: inline-block, 80px wide  |  .rahasia: removed from layout  |  nav a: block */\n</style>\n\n<span class=\"tag\">Pedas</span>\n<p class=\"rahasia\">Jangan tampilkan aku</p>\n<nav><a href=\"#\">Beranda</a><a href=\"#\">Menu</a></nav>\n",
    solution: "<style>\n  .tag { display: inline-block; width: 80px; }\n  .rahasia { display: none; }\n  nav a { display: block; }\n</style>\n\n<span class=\"tag\">Pedas</span>\n<p class=\"rahasia\">Jangan tampilkan aku</p>\n<nav><a href=\"#\">Beranda</a><a href=\"#\">Menu</a></nav>\n",
    checks: [
      { dom: { selector: ".tag", style: { display: "inline-block", width: "80px" } } },
      { dom: { selector: ".rahasia", style: { display: "none" } } },
      { dom: { selector: "nav a", style: { display: "block" } } },
    ],
  }, {
    title: "Tiga jenis display",
    prompt: "`.tag` jadi `inline-block` selebar `80px`, `.rahasia` hilang dari layout, dan semua `a` di dalam `nav` jadi `block`.",
    hint: "Semuanya hanya `display`, ditambah `width` untuk `.tag`.",
    tests: ["Tag inline-block 80px", "Rahasia tidak tampil", "Link nav berupa block"],
  }, {
    title: "Three kinds of display",
    prompt: "`.tag` becomes an `inline-block` `80px` wide, `.rahasia` is removed from layout, and every `a` inside `nav` becomes `block`.",
    hint: "It's all `display`, plus `width` for `.tag`.",
    tests: ["Tag is inline-block 80px", "Secret isn't shown", "Nav links are block"],
  }),

  quiz("css-position-01", 2, {
    title: "Absolute menempel ke mana?",
    prompt: "Lencana `position: absolute; top: 0; right: 0` menempel di pojok kanan atas...",
    hint: "Ia mencari induk terdekat yang diposisikan.",
    options: [
      ["Selalu pojok layar", "Itu perilaku `fixed`."],
      ["Selalu pojok kartu terdekat apa pun posisinya", "Induk harus punya `position` selain `static`."],
      ["Induk terdekat yang punya `position` selain static; kalau tidak ada, halaman", "Betul."],
      ["Elemen sebelumnya", "Bukan elemen saudara, tapi induk."],
    ],
  }, {
    title: "Absolute sticks to what?",
    prompt: "A badge with `position: absolute; top: 0; right: 0` sticks to the top-right corner of...",
    hint: "It looks for the nearest positioned ancestor.",
    options: [
      ["Always the screen corner", "That's `fixed` behavior."],
      ["Always the nearest card whatever its position", "The ancestor must have a `position` other than `static`."],
      ["The nearest ancestor with a non-static `position`; otherwise the page", "Right."],
      ["The previous element", "It's the ancestor, not a sibling."],
    ],
  }),
  blank("css-position-02", ".kartu { position: [[0]]; }\n.lencana { position: [[1]]; top: 0; right: 0; }\n.header { position: [[2]]; top: 0; }", [["relative"], ["absolute"], ["sticky", "fixed"]], {
    title: "Lencana di pojok kartu",
    prompt: "Jadikan kartu patokan, tempel lencana di pojoknya, dan buat header menempel di atas saat di-scroll.",
    hint: "Patokan memakai `relative`, tempelan bebas memakai `absolute`, dan menempel saat scroll adalah `sticky`.",
    explain: "`relative` pada induk menjadi patokan, `absolute` menempel pada patokan, `sticky` menempel saat scroll.",
  }, {
    title: "Badge at the card corner",
    prompt: "Make the card the reference, pin the badge to its corner, and make the header stick to the top while scrolling.",
    hint: "A reference uses `relative`, a free pin uses `absolute`, and sticking on scroll is `sticky`.",
    explain: "`relative` on the parent becomes the reference, `absolute` pins to it, `sticky` sticks while scrolling.",
  }),
  challenge("css-position-03", "html", {
    starter: "<style>\n  .kartu { width: 200px; height: 100px; background: #eef; }\n  /* .kartu is the reference; .lencana pinned top right; .lencana above others (z-index 5) */\n</style>\n\n<div class=\"kartu\">Es teh<span class=\"lencana\">Baru</span></div>\n",
    solution: "<style>\n  .kartu { width: 200px; height: 100px; background: #eef; position: relative; }\n  .lencana { position: absolute; top: 0; right: 0; z-index: 5; }\n</style>\n\n<div class=\"kartu\">Es teh<span class=\"lencana\">Baru</span></div>\n",
    checks: [
      { dom: { selector: ".kartu", style: { position: "relative" } } },
      { dom: { selector: ".lencana", style: { position: "absolute", top: "0px", right: "0px" } } },
      { dom: { selector: ".lencana", style: { "z-index": "5" } } },
    ],
  }, {
    title: "Pasang lencana",
    prompt: "Jadikan `.kartu` patokan, tempelkan `.lencana` di pojok kanan atas (`top: 0; right: 0`), dan beri `z-index: 5`.",
    hint: "`relative` untuk induk, `absolute` untuk lencana.",
    tests: ["Kartu menjadi patokan", "Lencana menempel di kanan atas", "Lencana berada di atas"],
  }, {
    title: "Attach the badge",
    prompt: "Make `.kartu` the reference, pin `.lencana` to the top right (`top: 0; right: 0`), and give it `z-index: 5`.",
    hint: "`relative` for the parent, `absolute` for the badge.",
    tests: ["The card is the reference", "The badge sits top right", "The badge is on top"],
  }),

  // 09 Flexbox
  quiz("css-flex-01", 0, {
    title: "Satu baris",
    prompt: "Tiga `div` menumpuk ke bawah. Cara tercepat menyejajarkan ke samping?",
    hint: "Aktifkan flexbox di induknya.",
    options: [
      ["Beri induk `display: flex`", "Betul. Anak langsung jadi flex item dalam satu baris."],
      ["Beri anak `display: flex`", "Flex dipasang di induk, bukan di anak."],
      ["Beri induk `flex-wrap: wrap`", "Belum jadi flex container tanpa `display: flex`."],
      ["Beri anak `margin: auto`", "Itu tidak menyejajarkan."],
    ],
  }, {
    title: "One row",
    prompt: "Three `div`s stack downwards. What's the quickest way to line them up sideways?",
    hint: "Turn on flexbox on the parent.",
    options: [
      ["Give the parent `display: flex`", "Right. Direct children become flex items in a row."],
      ["Give the children `display: flex`", "Flex goes on the parent, not the children."],
      ["Give the parent `flex-wrap: wrap`", "It isn't a flex container without `display: flex`."],
      ["Give the children `margin: auto`", "That doesn't line them up."],
    ],
  }),
  blank("css-flex-02", ".baris {\n  [[0]]: flex;\n  flex-direction: [[1]];\n  justify-content: [[2]];\n}", [["display"], ["column"], ["center"]], {
    title: "Flex container",
    prompt: "Aktifkan flex, susun anak ke bawah, dan pusatkan di sepanjang sumbu utama.",
    hint: "Properti pengaktif, arah ke bawah, dan perataan tengah.",
    explain: "`display: flex`, `flex-direction: column`, dan `justify-content: center`.",
  }, {
    title: "Flex container",
    prompt: "Turn flex on, stack the children downward, and center along the main axis.",
    hint: "The activating property, the downward direction, and center alignment.",
    explain: "`display: flex`, `flex-direction: column` and `justify-content: center`.",
  }),
  challenge("css-flex-03", "html", {
    starter: "<style>\n  /* .nav: flex row, items spread to both ends  |  .tumpuk: flex column */\n</style>\n\n<div class=\"nav\"><b>Logo</b><a href=\"#\">Menu</a></div>\n<div class=\"tumpuk\"><p>Satu</p><p>Dua</p></div>\n",
    solution: "<style>\n  .nav { display: flex; justify-content: space-between; }\n  .tumpuk { display: flex; flex-direction: column; }\n</style>\n\n<div class=\"nav\"><b>Logo</b><a href=\"#\">Menu</a></div>\n<div class=\"tumpuk\"><p>Satu</p><p>Dua</p></div>\n",
    checks: [
      { dom: { selector: ".nav", style: { display: "flex" } } },
      { dom: { selector: ".nav", style: { "justify-content": "space-between" } } },
      { dom: { selector: ".tumpuk", style: { display: "flex", "flex-direction": "column" } } },
    ],
  }, {
    title: "Navbar dan tumpukan",
    prompt: "`.nav` jadi flex dengan isi di kedua ujung (`space-between`). `.tumpuk` jadi flex yang menyusun anak ke bawah.",
    hint: "`justify-content` untuk perataan, `flex-direction` untuk arah.",
    tests: ["Nav memakai flex", "Isi nav di kedua ujung", "Tumpukan berarah kolom"],
  }, {
    title: "Navbar and stack",
    prompt: "`.nav` becomes flex with items at both ends (`space-between`). `.tumpuk` becomes flex stacking its children downward.",
    hint: "`justify-content` for alignment, `flex-direction` for direction.",
    tests: ["Nav uses flex", "Nav items sit at both ends", "The stack uses a column direction"],
  }),

  quiz("css-flexalign-01", 3, {
    title: "Dua sumbu",
    prompt: "Pada `flex-direction: column`, properti mana yang memusatkan anak secara **horizontal**?",
    hint: "Saat kolom, sumbu utama jadi vertikal.",
    options: [
      ["`justify-content: center`", "Pada kolom, itu memusatkan secara vertikal."],
      ["`text-align: center`", "Itu mengatur teks, bukan item flex."],
      ["`align-content: center`", "Itu untuk beberapa baris, bukan satu."],
      ["`align-items: center`", "Betul. `align-items` bekerja di sumbu silang."],
    ],
  }, {
    title: "Two axes",
    prompt: "With `flex-direction: column`, which property centers children **horizontally**?",
    hint: "In a column, the main axis becomes vertical.",
    options: [
      ["`justify-content: center`", "In a column, that centers vertically."],
      ["`text-align: center`", "That aligns text, not flex items."],
      ["`align-content: center`", "That's for multiple lines, not one."],
      ["`align-items: center`", "Right. `align-items` works on the cross axis."],
    ],
  }),
  blank("css-flexalign-02", ".wadah {\n  display: flex;\n  align-items: [[0]];\n  gap: [[1]];\n  flex-wrap: [[2]];\n}", [["center"], ["12px"], ["wrap"]], {
    title: "Rapi dan boleh turun baris",
    prompt: "Pusatkan item di sumbu silang, beri jarak `12px`, dan izinkan item pindah baris saat sempit.",
    hint: "Perataan tengah, jarak antar item, dan nilai yang mengizinkan pindah baris.",
    explain: "`align-items: center`, `gap: 12px`, dan `flex-wrap: wrap`.",
  }, {
    title: "Tidy, and allowed to wrap",
    prompt: "Center items on the cross axis, add a `12px` gap, and allow items to move to a new row when narrow.",
    hint: "Center alignment, the spacing between items, and the value that allows wrapping.",
    explain: "`align-items: center`, `gap: 12px` and `flex-wrap: wrap`.",
  }),
  challenge("css-flexalign-03", "html", {
    starter: "<style>\n  .wadah { height: 100px; background: #eef; }\n  /* flex, items centered vertically, 12px gap, allow wrapping */\n</style>\n\n<div class=\"wadah\"><span>A</span><span>B</span><span>C</span></div>\n",
    solution: "<style>\n  .wadah { height: 100px; background: #eef; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }\n</style>\n\n<div class=\"wadah\"><span>A</span><span>B</span><span>C</span></div>\n",
    checks: [
      { dom: { selector: ".wadah", style: { display: "flex", "align-items": "center" } } },
      { dom: { selector: ".wadah", style: { "column-gap": "12px" } } },
      { dom: { selector: ".wadah", style: { "flex-wrap": "wrap" } } },
    ],
  }, {
    title: "Wadah serbaguna",
    prompt: "Jadikan `.wadah` flex, pusatkan item secara vertikal, beri jarak `12px`, dan izinkan `wrap`.",
    hint: "Untuk jarak pakai `gap`.",
    tests: ["Wadah flex dan item di tengah", "Jarak 12px", "Boleh pindah baris"],
  }, {
    title: "An all-purpose container",
    prompt: "Make `.wadah` flex, center items vertically, add a `12px` gap, and allow `wrap`.",
    hint: "For spacing use `gap`.",
    tests: ["Container is flex with centered items", "12px gap", "Allowed to wrap"],
  }),

  quiz("css-flexitem-01", 1, {
    title: "Berbagi ruang",
    prompt: "Tiga item dalam flex container, masing-masing `flex: 1`. Apa yang terjadi pada lebarnya?",
    hint: "Angka pada `flex` adalah jatah ruang sisa.",
    options: [
      ["Semua menjadi 1px", "Angka 1 bukan piksel."],
      ["Ketiganya berbagi ruang sama rata", "Betul."],
      ["Item pertama saja yang melebar", "Semua punya jatah yang sama."],
      ["Item tidak boleh menyusut", "Itu urusan `flex-shrink`."],
    ],
  }, {
    title: "Sharing space",
    prompt: "Three items inside a flex container each get `flex: 1`. What happens to their widths?",
    hint: "The number in `flex` is the share of the leftover space.",
    options: [
      ["They all become 1px", "The 1 isn't pixels."],
      ["All three share the space equally", "Right."],
      ["Only the first one grows", "They all have the same share."],
      ["Items may not shrink", "That's `flex-shrink`'s job."],
    ],
  }),
  blank("css-flexitem-02", ".kiri { flex: [[0]] 0 200px; }\n.kanan { flex: [[1]]; }\n.item { align-self: [[2]]; }", [["0"], ["1"], ["center", "flex-end", "flex-start", "end"]], {
    title: "Sidebar tetap, isi lentur",
    prompt: "Sidebar `.kiri` tidak boleh membesar (grow 0) dan lebar dasarnya 200px. `.kanan` mengisi sisanya. `.item` mau dipusatkan sendiri di sumbu silang.",
    hint: "Format: grow shrink basis. Sisanya `flex: 1`. Perataan diri sendiri memakai `align-self`.",
    explain: "`flex: 0 0 200px` mengunci lebar, `flex: 1` mengisi sisa, dan `align-self` mengatur satu item.",
  }, {
    title: "Fixed sidebar, fluid content",
    prompt: "The `.kiri` sidebar must not grow (grow 0) and has a 200px base. `.kanan` fills the rest. `.item` wants to center itself on the cross axis.",
    hint: "Format: grow shrink basis. The rest is `flex: 1`. Self-alignment uses `align-self`.",
    explain: "`flex: 0 0 200px` locks the width, `flex: 1` fills the rest, and `align-self` positions a single item.",
  }),
  challenge("css-flexitem-03", "html", {
    starter: "<style>\n  .layout { display: flex; width: 600px; }\n  /* .kiri: fixed 200px, never grows or shrinks  |  .kanan: takes all remaining space */\n</style>\n\n<div class=\"layout\">\n  <aside class=\"kiri\">Menu</aside>\n  <main class=\"kanan\">Isi halaman</main>\n</div>\n",
    solution: "<style>\n  .layout { display: flex; width: 600px; }\n  .kiri { flex: 0 0 200px; }\n  .kanan { flex: 1; }\n</style>\n\n<div class=\"layout\">\n  <aside class=\"kiri\">Menu</aside>\n  <main class=\"kanan\">Isi halaman</main>\n</div>\n",
    checks: [
      { dom: { selector: ".kiri", style: { "flex-basis": "200px", "flex-grow": "0" } } },
      { dom: { selector: ".kanan", style: { "flex-grow": "1" } } },
      { dom: { selector: ".kanan", style: { width: "400px" } } },
    ],
  }, {
    title: "Layout dua kolom",
    prompt: "`.kiri` selalu `200px` (tidak tumbuh, tidak menyusut), `.kanan` mengambil seluruh sisa lebar (container 600px).",
    hint: "`flex: 0 0 200px` dan `flex: 1`.",
    tests: ["Kiri berukuran dasar 200px dan tidak tumbuh", "Kanan tumbuh", "Kanan selebar 400px"],
  }, {
    title: "Two-column layout",
    prompt: "`.kiri` is always `200px` (doesn't grow or shrink), `.kanan` takes all the remaining width (the container is 600px).",
    hint: "`flex: 0 0 200px` and `flex: 1`.",
    tests: ["Left has a 200px base and doesn't grow", "Right grows", "Right is 400px wide"],
  }),

  // 10 Grid
  quiz("css-grid-01", 2, {
    title: "Satuan fr",
    prompt: "Apa arti `grid-template-columns: 1fr 2fr`?",
    hint: "`fr` adalah pecahan ruang sisa.",
    options: [
      ["Dua kolom masing-masing 1px dan 2px", "`fr` bukan piksel."],
      ["Dua kolom sama lebar", "Kolom kedua mendapat jatah dua kali."],
      ["Dua kolom, yang kedua dua kali lebih lebar dari yang pertama", "Betul."],
      ["Satu kolom dengan dua baris", "Itu bukan arti dari properti ini."],
    ],
  }, {
    title: "The fr unit",
    prompt: "What does `grid-template-columns: 1fr 2fr` mean?",
    hint: "`fr` is a fraction of the leftover space.",
    options: [
      ["Two columns of 1px and 2px", "`fr` isn't pixels."],
      ["Two equal columns", "The second gets twice the share."],
      ["Two columns, the second twice as wide as the first", "Right."],
      ["One column with two rows", "That isn't what this property means."],
    ],
  }),
  blank("css-grid-02", ".galeri {\n  display: [[0]];\n  grid-template-columns: repeat([[1]], 1fr);\n  gap: [[2]];\n}", [["grid"], ["3"], ["16px"]], {
    title: "Tiga kolom sama lebar",
    prompt: "Buat grid dengan tiga kolom sama lebar dan jarak `16px`.",
    hint: "Aktifkan grid, ulangi kolom tiga kali, lalu jarak.",
    explain: "`display: grid`, `repeat(3, 1fr)` untuk tiga kolom, dan `gap: 16px`.",
  }, {
    title: "Three equal columns",
    prompt: "Make a grid with three equal columns and a `16px` gap.",
    hint: "Turn on grid, repeat the column three times, then the gap.",
    explain: "`display: grid`, `repeat(3, 1fr)` for three columns, and `gap: 16px`.",
  }),
  challenge("css-grid-03", "html", {
    starter: "<style>\n  .galeri { width: 320px; }\n  /* 3 equal columns with a 10px gap */\n  .galeri div { background: #cfe; height: 40px; }\n</style>\n\n<div class=\"galeri\">\n  <div></div><div></div><div></div>\n  <div></div><div></div><div></div>\n</div>\n",
    solution: "<style>\n  .galeri { width: 320px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n  .galeri div { background: #cfe; height: 40px; }\n</style>\n\n<div class=\"galeri\">\n  <div></div><div></div><div></div>\n  <div></div><div></div><div></div>\n</div>\n",
    checks: [
      { dom: { selector: ".galeri", style: { display: "grid" } } },
      { dom: { selector: ".galeri", style: { "grid-template-columns": "100px 100px 100px" } } },
      { dom: { selector: ".galeri", style: { "column-gap": "10px" } } },
    ],
  }, {
    title: "Galeri tiga kolom",
    prompt: "Jadikan `.galeri` grid dengan tiga kolom sama lebar dan `gap: 10px`.",
    hint: "`repeat(3, 1fr)`.",
    tests: ["Galeri memakai grid", "Tiga kolom masing-masing 100px", "Jarak 10px"],
  }, {
    title: "Three-column gallery",
    prompt: "Make `.galeri` a grid with three equal columns and `gap: 10px`.",
    hint: "`repeat(3, 1fr)`.",
    tests: ["Gallery uses grid", "Three columns of 100px each", "10px gap"],
  }),

  quiz("css-gridarea-01", 0, {
    title: "Grid yang menyesuaikan diri",
    prompt: "Mana yang membuat kartu otomatis mengisi baris sebanyak mungkin, minimal 200px per kartu?",
    hint: "Gabungan `repeat`, `auto-fit`, dan `minmax`.",
    options: [
      ["`repeat(auto-fit, minmax(200px, 1fr))`", "Betul. Jumlah kolom menyesuaikan lebar wadah."],
      ["`repeat(3, 200px)`", "Selalu tiga kolom tetap."],
      ["`1fr 200px`", "Dua kolom saja."],
      ["`auto-fit 200px`", "Bukan sintaks yang valid."],
    ],
  }, {
    title: "A self-adjusting grid",
    prompt: "Which one makes cards automatically fill as many per row as fit, at least 200px each?",
    hint: "A mix of `repeat`, `auto-fit` and `minmax`.",
    options: [
      ["`repeat(auto-fit, minmax(200px, 1fr))`", "Right. The column count adapts to the container width."],
      ["`repeat(3, 200px)`", "Always three fixed columns."],
      ["`1fr 200px`", "Only two columns."],
      ["`auto-fit 200px`", "Not valid syntax."],
    ],
  }),
  blank("css-gridarea-02", ".galeri { grid-template-columns: repeat([[0]], minmax(200px, 1fr)); }\n.lebar { grid-column: [[1]] / span 2; }\n.header { grid-area: [[2]]; }", [["auto-fit", "auto-fill"], ["1"], ["header"]], {
    title: "Menempatkan item",
    prompt: "Kolom otomatis menyesuaikan, `.lebar` mulai dari garis 1 dan membentang dua kolom, `.header` menempati area bernama `header`.",
    hint: "Kata kunci kolom otomatis, nomor garis awal, dan nama area.",
    explain: "`auto-fit` membuat kolom otomatis, `grid-column: 1 / span 2` membentang, dan `grid-area: header` memakai nama area.",
  }, {
    title: "Placing items",
    prompt: "Columns adapt automatically, `.lebar` starts at line 1 and spans two columns, `.header` takes the named area `header`.",
    hint: "The automatic columns keyword, the starting line number and the area name.",
    explain: "`auto-fit` makes columns automatic, `grid-column: 1 / span 2` spans, and `grid-area: header` uses the area name.",
  }),
  arrange("css-gridarea-03", [
    ".layout {",
    "  display: grid;",
    "  grid-template-columns: 200px 1fr;",
    "  grid-template-areas:",
    "    \"header header\"",
    "    \"sidebar main\";",
    "}",
    ".header { grid-area: header; }",
    ".sidebar { grid-area: sidebar; }",
    ".main { grid-area: main; }",
  ], {
    title: "Layout blog dengan area",
    prompt: "Susun CSS untuk layout blog: header selebar penuh, lalu sidebar dan main berdampingan.",
    hint: "Grid dan kolomnya dulu, lalu peta areanya, baru tiap elemen menyebut nama areanya.",
    explain: "`grid-template-areas` menggambar peta layout, lalu `grid-area` menempatkan elemen sesuai nama.",
  }, {
    title: "Blog layout with areas",
    prompt: "Arrange the CSS for a blog layout: a full-width header, then a sidebar and main side by side.",
    hint: "The grid and its columns first, then the area map, then each element names its area.",
    explain: "`grid-template-areas` draws the layout map, then `grid-area` places elements by name.",
  }),

  // 11 Responsif
  quiz("css-media-01", 1, {
    title: "Mobile-first",
    prompt: "Pendekatan mobile-first memakai media query dengan...",
    hint: "Mulai dari layar kecil, lalu tambah aturan untuk layar yang lebih lebar.",
    options: [
      ["`max-width`, dari desktop turun ke HP", "Itu pendekatan desktop-first."],
      ["`min-width`, dari HP naik ke layar lebar", "Betul."],
      ["`orientation` saja", "Itu bukan inti mobile-first."],
      ["`print`", "Itu untuk media cetak."],
    ],
  }, {
    title: "Mobile-first",
    prompt: "The mobile-first approach uses media queries with...",
    hint: "Start from the small screen, then add rules for wider ones.",
    options: [
      ["`max-width`, going from desktop down to phone", "That's desktop-first."],
      ["`min-width`, going from phone up to wide screens", "Right."],
      ["`orientation` only", "That isn't the heart of mobile-first."],
      ["`print`", "That's for printed media."],
    ],
  }),
  blank("css-media-02", "@[[0]] ([[1]]-width: 768px) {\n  .kartu { flex-direction: [[2]]; }\n}", [["media"], ["min"], ["row"]], {
    title: "Media query pertama",
    prompt: "Saat layar minimal 768px, susun kartu berdampingan.",
    hint: "At-rule untuk media, kata untuk batas bawah, dan arah ke samping.",
    explain: "`@media (min-width: 768px)` berlaku pada layar selebar itu atau lebih, dan `row` menyusun ke samping.",
  }, {
    title: "Your first media query",
    prompt: "When the screen is at least 768px wide, line the cards up side by side.",
    hint: "The at-rule for media, the word for a lower bound, and the sideways direction.",
    explain: "`@media (min-width: 768px)` applies at that width or wider, and `row` lines items sideways.",
  }),
  arrange("css-media-03", [
    ".menu {",
    "  display: flex;",
    "  flex-direction: column;",
    "}",
    "@media (min-width: 768px) {",
    "  .menu {",
    "    flex-direction: row;",
    "  }",
    "}",
  ], {
    title: "Menu yang berubah",
    prompt: "Susun CSS mobile-first: menu bertumpuk di HP dan berjajar di layar 768px ke atas.",
    hint: "Aturan dasar dulu, baru media query yang menimpa.",
    explain: "Aturan dasar berlaku untuk HP, lalu media query `min-width` mengubah arah untuk layar lebar.",
  }, {
    title: "A menu that changes",
    prompt: "Arrange mobile-first CSS: the menu stacks on phones and lines up on screens 768px and wider.",
    hint: "The base rule first, then the overriding media query.",
    explain: "The base rule is for phones, then a `min-width` media query changes the direction for wide screens.",
  }),

  quiz("css-resp-01", 3, {
    title: "Tanpa meta viewport",
    prompt: "Halamanmu tampak seperti situs desktop yang diperkecil di HP. Apa yang kemungkinan hilang?",
    hint: "Satu tag di `head`.",
    options: [
      ["`<meta charset>`", "Itu untuk karakter, bukan lebar."],
      ["`<title>`", "Itu hanya judul tab."],
      ["`<link rel=\"icon\">`", "Itu hanya ikon tab."],
      ["`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`", "Betul. Tanpa ini HP berpura-pura layarnya lebar."],
    ],
  }, {
    title: "Without the viewport meta",
    prompt: "Your page looks like a shrunken desktop site on a phone. What's probably missing?",
    hint: "One tag in `head`.",
    options: [
      ["`<meta charset>`", "That's about characters, not width."],
      ["`<title>`", "That's just the tab title."],
      ["`<link rel=\"icon\">`", "That's just the tab icon."],
      ["`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`", "Right. Without it phones pretend the screen is wide."],
    ],
  }),
  blank("css-resp-02", "<meta name=\"[[0]]\" content=\"width=device-width, initial-scale=1\">\n/* css */\nimg { [[1]]-width: 100%; height: [[2]]; }", [["viewport"], ["max"], ["auto"]], {
    title: "Dasar responsif",
    prompt: "Lengkapi meta tag dan aturan gambar yang tidak pernah melebihi wadah dan tetap proporsional.",
    hint: "Nama meta untuk layar, batas lebar maksimum, dan tinggi otomatis.",
    explain: "`viewport` memberi tahu HP lebar sebenarnya; `max-width: 100%` dan `height: auto` menjaga gambar.",
  }, {
    title: "Responsive basics",
    prompt: "Complete the meta tag and the image rule that never exceeds its container and keeps proportions.",
    hint: "The meta name for the screen, the maximum width limit and automatic height.",
    explain: "`viewport` tells phones the real width; `max-width: 100%` and `height: auto` protect the image.",
  }),
  challenge("css-resp-03", "html", {
    starter: "<style>\n  /* .wadah: max 600px wide, 16px side padding  |  img: never wider than its container, keeps proportions */\n</style>\n\n<div class=\"wadah\">\n  <img src=\"https://picsum.photos/id/431/1200/600\" alt=\"Kopi\">\n</div>\n",
    solution: "<style>\n  .wadah { max-width: 600px; padding: 0 16px; margin: 0 auto; }\n  img { max-width: 100%; height: auto; }\n</style>\n\n<div class=\"wadah\">\n  <img src=\"https://picsum.photos/id/431/1200/600\" alt=\"Kopi\">\n</div>\n",
    checks: [
      { dom: { selector: ".wadah", style: { "max-width": "600px" } } },
      { dom: { selector: ".wadah", style: { "padding-left": "16px" } } },
      { dom: { selector: "img", style: { "max-width": "100%" } } },
    ],
  }, {
    title: "Wadah yang luwes",
    prompt: "`.wadah` maksimal `600px` dan padding kiri-kanan `16px`. Gambar `max-width: 100%` dan `height: auto`.",
    hint: "`max-width` bukan `width`, supaya wadah mengecil di HP.",
    tests: ["Lebar maksimal 600px", "Padding samping 16px", "Gambar tidak melebihi wadah"],
  }, {
    title: "A flexible container",
    prompt: "`.wadah` is at most `600px` wide with `16px` side padding. The image gets `max-width: 100%` and `height: auto`.",
    hint: "`max-width`, not `width`, so the container shrinks on phones.",
    tests: ["Max width 600px", "Side padding 16px", "The image doesn't exceed its container"],
  }),

  // 12 Transformasi dan animasi
  quiz("css-transform-01", 2, {
    title: "Transform dan tata letak",
    prompt: "Kamu memberi `transform: scale(2)` pada satu kartu. Bagaimana kartu di sekitarnya?",
    hint: "Transform hanya mengubah gambar, bukan tempat yang dipesan di layout.",
    options: [
      ["Bergeser menjauh", "Layout tidak dihitung ulang."],
      ["Ikut membesar", "Hanya elemen itu yang berubah."],
      ["Tidak bergerak, kartu yang membesar menimpa mereka", "Betul. Transform tidak mempengaruhi tata letak."],
      ["Menghilang", "Tidak ada yang hilang."],
    ],
  }, {
    title: "Transform and layout",
    prompt: "You apply `transform: scale(2)` to one card. What about the neighboring cards?",
    hint: "Transform changes only the drawing, not the space reserved in layout.",
    options: [
      ["They shift away", "Layout isn't recalculated."],
      ["They grow too", "Only that element changes."],
      ["They stay put, and the enlarged card overlaps them", "Right. Transform doesn't affect layout."],
      ["They disappear", "Nothing disappears."],
    ],
  }),
  blank("css-transform-02", ".btn { transition: [[0]] 0.3s ease; }\n.btn:hover { transform: [[1]](1.1); }\n.ikon { transform: rotate([[2]]); }", [["transform", "all"], ["scale"], ["45deg"]], {
    title: "Tombol yang membesar",
    prompt: "Animasikan perubahan `transform` selama 0.3 detik, perbesar tombol 1.1 kali saat hover, dan putar ikon 45 derajat.",
    hint: "Nama properti yang dianimasikan, fungsi pembesaran, lalu sudut putar.",
    explain: "`transition: transform`, `scale(1.1)`, dan `rotate(45deg)`.",
  }, {
    title: "The growing button",
    prompt: "Animate `transform` changes over 0.3 seconds, enlarge the button 1.1 times on hover, and rotate the icon 45 degrees.",
    hint: "The animated property name, the enlarging function, then the rotation angle.",
    explain: "`transition: transform`, `scale(1.1)` and `rotate(45deg)`.",
  }),
  challenge("css-transform-03", "html", {
    starter: "<style>\n  /* .btn: transition on transform, 0.3s  |  .besar: scaled up 1.5x */\n  .btn { padding: 8px 16px; }\n</style>\n\n<button class=\"btn\">Pesan</button>\n<div class=\"besar\">Besar</div>\n",
    solution: "<style>\n  .btn { padding: 8px 16px; transition: transform 0.3s; }\n  .btn:hover { transform: translateY(-2px); }\n  .besar { transform: scale(1.5); }\n</style>\n\n<button class=\"btn\">Pesan</button>\n<div class=\"besar\">Besar</div>\n",
    checks: [
      { dom: { selector: ".btn", style: { "transition-property": "transform" } } },
      { dom: { selector: ".btn", style: { "transition-duration": "0.3s" } } },
      { dom: { selector: ".besar", style: { transform: "matrix(1.5, 0, 0, 1.5, 0, 0)" } } },
    ],
  }, {
    title: "Transisi dan skala",
    prompt: "`.btn` mentransisikan `transform` selama `0.3s`. `.besar` diperbesar dengan `scale(1.5)`.",
    hint: "`transition: transform 0.3s` dan `transform: scale(1.5)`.",
    tests: ["Transisi pada transform", "Durasi 0.3 detik", "Elemen besar berskala 1.5"],
  }, {
    title: "Transition and scale",
    prompt: "`.btn` transitions `transform` over `0.3s`. `.besar` is enlarged with `scale(1.5)`.",
    hint: "`transition: transform 0.3s` and `transform: scale(1.5)`.",
    tests: ["Transition on transform", "Duration 0.3 seconds", "The big element is scaled 1.5"],
  }),

  quiz("css-keyframes-01", 0, {
    title: "Animasi yang tidak jalan",
    prompt: "Kamu menulis `.kotak { animation: 1s infinite; }` dan `@keyframes goyang { ... }`, tapi tidak bergerak. Kenapa?",
    hint: "Animasi perlu tahu keyframes mana yang dipakai.",
    options: [
      ["Nama `goyang` belum disebut di `animation`", "Betul. Tulis `animation: goyang 1s infinite`."],
      ["`infinite` tidak boleh dipakai", "Boleh."],
      ["Harus ada `transition` juga", "Animation dan transition terpisah."],
      ["Keyframes harus di dalam `.kotak`", "`@keyframes` ditulis di luar selektor."],
    ],
  }, {
    title: "The animation that won't run",
    prompt: "You wrote `.kotak { animation: 1s infinite; }` and `@keyframes goyang { ... }`, but nothing moves. Why?",
    hint: "An animation needs to know which keyframes to use.",
    options: [
      ["The name `goyang` isn't mentioned in `animation`", "Right. Write `animation: goyang 1s infinite`."],
      ["`infinite` isn't allowed", "It is allowed."],
      ["A `transition` is needed too", "Animation and transition are separate."],
      ["Keyframes must be inside `.kotak`", "`@keyframes` is written outside selectors."],
    ],
  }),
  blank("css-keyframes-02", "@[[0]] muncul {\n  from { opacity: 0; }\n  [[1]] { opacity: 1; }\n}\n.kotak { animation: muncul 1s [[2]]; }", [["keyframes"], ["to"], ["infinite"]], {
    title: "Keyframes pertama",
    prompt: "Definisikan animasi `muncul` dari transparan ke penuh, lalu putar tanpa henti.",
    hint: "At-rule untuk animasi, kata untuk titik akhir, dan jumlah ulang tanpa batas.",
    explain: "`@keyframes` mendefinisikan, `to` adalah titik akhir, dan `infinite` mengulang selamanya.",
  }, {
    title: "Your first keyframes",
    prompt: "Define the `muncul` animation from transparent to opaque, then play it forever.",
    hint: "The at-rule for animations, the word for the end point and the endless repeat count.",
    explain: "`@keyframes` defines, `to` is the end point and `infinite` repeats forever.",
  }),
  challenge("css-keyframes-03", "html", {
    starter: "<style>\n  @keyframes pulse {\n    0%, 100% { transform: scale(1); }\n    50% { transform: scale(1.2); }\n  }\n  /* .jantung: run pulse for 2s, forever */\n</style>\n\n<div class=\"jantung\">Halo</div>\n",
    solution: "<style>\n  @keyframes pulse {\n    0%, 100% { transform: scale(1); }\n    50% { transform: scale(1.2); }\n  }\n  .jantung { animation: pulse 2s infinite; }\n</style>\n\n<div class=\"jantung\">Halo</div>\n",
    checks: [
      { dom: { selector: ".jantung", style: { "animation-name": "pulse" } } },
      { dom: { selector: ".jantung", style: { "animation-duration": "2s" } } },
      { dom: { selector: ".jantung", style: { "animation-iteration-count": "infinite" } } },
    ],
  }, {
    title: "Detak jantung",
    prompt: "Jalankan animasi `pulse` pada `.jantung` selama `2s`, berulang selamanya.",
    hint: "`animation: nama durasi jumlah-ulang`.",
    tests: ["Memakai animasi pulse", "Durasi 2 detik", "Berulang tanpa henti"],
  }, {
    title: "Heartbeat",
    prompt: "Run the `pulse` animation on `.jantung` for `2s`, repeating forever.",
    hint: "`animation: name duration iteration-count`.",
    tests: ["Uses the pulse animation", "2 second duration", "Repeats forever"],
  }),

  // 13 Variabel
  quiz("css-var-01", 1, {
    title: "Kenapa variabel?",
    prompt: "Warna merek dipakai di 20 tempat dan kamu mau menggantinya. Apa keuntungan variabel CSS?",
    hint: "Ubah di satu tempat.",
    options: [
      ["Warna jadi lebih terang", "Variabel tidak mengubah warna sendiri."],
      ["Cukup ubah nilai di satu tempat, semua pemakainya ikut berubah", "Betul."],
      ["Halaman jadi lebih cepat dimuat", "Bukan tujuan utamanya."],
      ["Tidak perlu lagi menulis warna", "Warna tetap ditulis, satu kali saja."],
    ],
  }, {
    title: "Why variables?",
    prompt: "A brand color is used in 20 places and you want to change it. What's the benefit of CSS variables?",
    hint: "Change it in one place.",
    options: [
      ["The color gets brighter", "Variables don't change colors by themselves."],
      ["Change the value in one place and every user follows", "Right."],
      ["The page loads faster", "That isn't the main point."],
      ["You never write colors again", "You still write the color, but only once."],
    ],
  }),
  blank("css-var-02", ":root { [[0]]: #0d9488; }\n.btn {\n  background: [[1]](--brand);\n  padding: var(--gap, [[2]]);\n}", [["--brand"], ["var"], ["8px"]], {
    title: "Memakai variabel",
    prompt: "Deklarasikan `--brand`, pakai di `.btn`, dan beri cadangan `8px` kalau `--gap` tidak ada.",
    hint: "Nama variabel diawali dua strip. Memakainya dengan fungsi `var()`. Nilai kedua adalah cadangan.",
    explain: "`--brand` mendeklarasikan, `var(--brand)` memakai, dan argumen kedua `var()` adalah nilai cadangan.",
  }, {
    title: "Using variables",
    prompt: "Declare `--brand`, use it in `.btn`, and give `8px` as a fallback if `--gap` doesn't exist.",
    hint: "A variable name starts with two dashes. Use it with the `var()` function. The second argument is the fallback.",
    explain: "`--brand` declares, `var(--brand)` uses, and `var()`'s second argument is the fallback.",
  }),
  challenge("css-var-03", "html", {
    starter: "<style>\n  /* :root: --brand teal and --gap 12px  |  .btn: background uses --brand, padding uses --gap */\n</style>\n\n<button class=\"btn\">Pesan</button>\n<div class=\"kartu\">Kartu</div>\n",
    solution: "<style>\n  :root { --brand: teal; --gap: 12px; }\n  .btn { background: var(--brand); padding: var(--gap); }\n  .kartu { border: 2px solid var(--brand); }\n</style>\n\n<button class=\"btn\">Pesan</button>\n<div class=\"kartu\">Kartu</div>\n",
    checks: [
      { dom: { selector: ".btn", style: { "background-color": "rgb(0, 128, 128)" } } },
      { dom: { selector: ".btn", style: { "padding-top": "12px" } } },
      { dom: { selector: ".kartu", style: { "border-top-color": "rgb(0, 128, 128)" } } },
    ],
  }, {
    title: "Tema satu tempat",
    prompt: "Deklarasikan `--brand: teal` dan `--gap: 12px` di `:root`. Pakai di `.btn` (latar dan padding) dan beri `.kartu` border `2px solid` berwarna `--brand`.",
    hint: "`var(--nama)` di tempat nilai biasanya berada.",
    tests: ["Tombol berlatar teal", "Padding tombol 12px", "Border kartu berwarna teal"],
  }, {
    title: "One-place theme",
    prompt: "Declare `--brand: teal` and `--gap: 12px` on `:root`. Use them on `.btn` (background and padding) and give `.kartu` a `2px solid` border in `--brand`.",
    hint: "`var(--name)` where the value would normally go.",
    tests: ["The button has a teal background", "Button padding is 12px", "The card border is teal"],
  }),

  // 14 Elemen umum
  quiz("css-listtabel-01", 2, {
    title: "Menu tanpa titik",
    prompt: "Daftar `ul` untuk menu navigasi mau dibuat tanpa titik dan tanpa indentasi. Cara yang benar?",
    hint: "Dua properti: penanda dan padding bawaan.",
    options: [
      ["`display: none`", "Itu menyembunyikan seluruh daftar."],
      ["`list-style: dot`", "Bukan nilai yang valid."],
      ["`list-style: none; padding: 0`", "Betul."],
      ["`text-decoration: none`", "Itu untuk garis pada teks."],
    ],
  }, {
    title: "A menu without bullets",
    prompt: "A navigation `ul` should have no bullets and no indentation. What's right?",
    hint: "Two properties: the marker and the default padding.",
    options: [
      ["`display: none`", "That hides the whole list."],
      ["`list-style: dot`", "Not a valid value."],
      ["`list-style: none; padding: 0`", "Right."],
      ["`text-decoration: none`", "That's for lines on text."],
    ],
  }),
  blank("css-listtabel-02", "ul { list-style: [[0]]; padding: [[1]]; }\ntable { border-collapse: [[2]]; }\ntd { padding: 8px; }", [["none"], ["0"], ["collapse"]], {
    title: "Daftar dan tabel rapi",
    prompt: "Hilangkan penanda dan padding daftar, dan gabungkan border sel tabel menjadi satu garis.",
    hint: "Dua nilai sederhana untuk daftar, dan satu kata untuk menyatukan border.",
    explain: "`list-style: none`, `padding: 0`, dan `border-collapse: collapse`.",
  }, {
    title: "Tidy lists and tables",
    prompt: "Remove the list's markers and padding, and merge table cell borders into a single line.",
    hint: "Two simple values for the list, and one word for merging borders.",
    explain: "`list-style: none`, `padding: 0` and `border-collapse: collapse`.",
  }),
  challenge("css-listtabel-03", "html", {
    starter: "<style>\n  /* ul: no markers  |  table: collapsed borders  |  td: 8px padding */\n</style>\n\n<ul><li>Beranda</li><li>Menu</li></ul>\n<table border=\"1\"><tr><td>Nasi</td><td>Rp 10.000</td></tr></table>\n",
    solution: "<style>\n  ul { list-style: none; }\n  table { border-collapse: collapse; }\n  td { padding: 8px; }\n</style>\n\n<ul><li>Beranda</li><li>Menu</li></ul>\n<table border=\"1\"><tr><td>Nasi</td><td>Rp 10.000</td></tr></table>\n",
    checks: [
      { dom: { selector: "ul", style: { "list-style-type": "none" } } },
      { dom: { selector: "table", style: { "border-collapse": "collapse" } } },
      { dom: { selector: "td", style: { "padding-top": "8px" } } },
    ],
  }, {
    title: "Daftar harga",
    prompt: "`ul` tanpa penanda, `table` dengan border menyatu, dan sel `td` berpadding `8px`.",
    hint: "`list-style`, `border-collapse`, dan `padding`.",
    tests: ["Daftar tanpa penanda", "Border tabel menyatu", "Sel berpadding 8px"],
  }, {
    title: "Price list",
    prompt: "A `ul` with no markers, a `table` with merged borders, and `td` cells with `8px` padding.",
    hint: "`list-style`, `border-collapse` and `padding`.",
    tests: ["List without markers", "Table borders merged", "Cells have 8px padding"],
  }),

  quiz("css-form-01", 0, {
    title: "Fokus yang terlihat",
    prompt: "Kamu mau input berubah border saat diketik atau dipilih dengan keyboard. Selektor yang tepat?",
    hint: "Pseudo-class untuk elemen yang sedang aktif menerima input.",
    options: [
      ["`input:focus`", "Betul. Berlaku saat input sedang fokus."],
      ["`input:hover`", "Itu hanya untuk mouse."],
      ["`input::focus`", "Dua titik dua adalah untuk pseudo-element."],
      ["`input[focus]`", "Itu mencari atribut `focus`, yang tidak ada."],
    ],
  }, {
    title: "A visible focus",
    prompt: "You want an input to change border when typed in or selected via keyboard. The right selector?",
    hint: "The pseudo-class for the element currently receiving input.",
    options: [
      ["`input:focus`", "Right. It applies while the input is focused."],
      ["`input:hover`", "That's only for the mouse."],
      ["`input::focus`", "Double colons are for pseudo-elements."],
      ["`input[focus]`", "That looks for a `focus` attribute, which doesn't exist."],
    ],
  }),
  blank("css-form-02", "input:[[0]] {\n  border-color: teal;\n  outline: 2px [[1]] teal;\n}\nbutton { cursor: [[2]]; }", [["focus", "focus-visible"], ["solid"], ["pointer"]], {
    title: "Form yang ramah",
    prompt: "Beri input yang sedang difokuskan outline `2px` tegas dan ubah kursor tombol menjadi tangan.",
    hint: "Pseudo-class fokus, gaya garis tegas, dan kursor tangan.",
    explain: "`:focus`, `solid`, dan `cursor: pointer`.",
  }, {
    title: "A friendly form",
    prompt: "Give the focused input a solid `2px` outline and change the button cursor into a hand.",
    hint: "The focus pseudo-class, the plain line style and the hand cursor.",
    explain: "`:focus`, `solid` and `cursor: pointer`.",
  }),
  challenge("css-form-03", "html", {
    starter: "<style>\n  /* input: padding 8px, radius 6px  |  button: teal background, white text, pointer cursor */\n</style>\n\n<form>\n  <input type=\"text\" placeholder=\"Nama\">\n  <button type=\"button\">Kirim</button>\n</form>\n",
    solution: "<style>\n  input { padding: 8px; border-radius: 6px; }\n  button { background: teal; color: white; cursor: pointer; border: 0; padding: 8px 16px; }\n</style>\n\n<form>\n  <input type=\"text\" placeholder=\"Nama\">\n  <button type=\"button\">Kirim</button>\n</form>\n",
    checks: [
      { dom: { selector: "input", style: { "padding-top": "8px", "border-top-left-radius": "6px" } } },
      { dom: { selector: "button", style: { "background-color": "rgb(0, 128, 128)", color: "rgb(255, 255, 255)" } } },
      { dom: { selector: "button", style: { cursor: "pointer" } } },
    ],
  }, {
    title: "Form yang cantik",
    prompt: "`input` berpadding `8px` dengan sudut `6px`. `button` berlatar `teal`, teks `white`, dan kursor `pointer`.",
    hint: "Elemen form tidak mewarisi font dan warna, jadi atur langsung.",
    tests: ["Input berpadding dan sudut bulat", "Tombol teal dengan teks putih", "Kursor tombol berupa tangan"],
  }, {
    title: "A pretty form",
    prompt: "`input` has `8px` padding and `6px` corners. `button` has a `teal` background, `white` text and a `pointer` cursor.",
    hint: "Form elements don't inherit font and color, so style them directly.",
    tests: ["Input has padding and rounded corners", "Button is teal with white text", "Button cursor is a hand"],
  }),

  // 15 Proyek akhir
  quiz("css-portofolio-01", 1, {
    title: "Mulai dari mana",
    prompt: "Kamu mau menata portofolio HTML dari nol. Urutan kerja yang paling masuk akal?",
    hint: "Fondasi dulu, hiasan belakangan.",
    options: [
      ["Animasi dulu, baru reset dan variabel", "Fondasi harus ada sebelum hiasan."],
      ["Reset dan variabel, lalu layout, lalu komponen, lalu responsif dan polesan", "Betul."],
      ["Langsung media query tanpa layout", "Media query mengubah sesuatu yang sudah ada."],
      ["Hanya warna, sisanya bawaan", "Tata letak juga perlu diatur."],
    ],
  }, {
    title: "Where to start",
    prompt: "You want to style an HTML portfolio from scratch. What's the most sensible order of work?",
    hint: "Foundations first, decoration later.",
    options: [
      ["Animation first, then reset and variables", "Foundations come before decoration."],
      ["Reset and variables, then layout, then components, then responsive and polish", "Right."],
      ["Straight to media queries with no layout", "Media queries change something that already exists."],
      ["Only colors, everything else default", "Layout needs attention too."],
    ],
  }),
  arrange("css-portofolio-02", [
    ":root {",
    "  --brand: #0d9488;",
    "}",
    "* { box-sizing: border-box; }",
    "body { font-family: sans-serif; line-height: 1.6; }",
    ".proyek {",
    "  display: grid;",
    "  gap: 16px;",
    "}",
    "@media (min-width: 768px) {",
    "  .proyek { grid-template-columns: repeat(2, 1fr); }",
    "}",
  ], {
    title: "Kerangka stylesheet",
    prompt: "Susun kerangka stylesheet portofolio dari variabel sampai layout responsif.",
    hint: "Variabel, reset, gaya dasar, layout mobile, lalu media query untuk layar lebar.",
    explain: "Stylesheet yang rapi mengalir dari fondasi (variabel, reset) ke layout dasar, lalu penyesuaian layar lebar.",
  }, {
    title: "Stylesheet skeleton",
    prompt: "Arrange the portfolio stylesheet skeleton from variables to responsive layout.",
    hint: "Variables, reset, base styles, mobile layout, then a media query for wide screens.",
    explain: "A tidy stylesheet flows from foundations (variables, reset) to base layout, then wide-screen adjustments.",
  }),
  challenge("css-portofolio-03", "html", {
    starter: "<style>\n  :root { --brand: #0d9488; }\n  /* .proyek: grid, two 200px columns, 16px gap  |  .kartu: 12px radius, 16px padding  |  .tombol: background uses --brand */\n</style>\n\n<section class=\"proyek\">\n  <article class=\"kartu\">Warung Online</article>\n  <article class=\"kartu\">Catatan Harian</article>\n</section>\n<a class=\"tombol\" href=\"#\">Hubungi saya</a>\n",
    solution: "<style>\n  :root { --brand: #0d9488; }\n  .proyek { display: grid; grid-template-columns: 200px 200px; gap: 16px; }\n  .kartu { border-radius: 12px; padding: 16px; }\n  .tombol { background: var(--brand); }\n</style>\n\n<section class=\"proyek\">\n  <article class=\"kartu\">Warung Online</article>\n  <article class=\"kartu\">Catatan Harian</article>\n</section>\n<a class=\"tombol\" href=\"#\">Hubungi saya</a>\n",
    checks: [
      { dom: { selector: ".proyek", style: { display: "grid", "grid-template-columns": "200px 200px" } } },
      { dom: { selector: ".kartu", style: { "border-top-left-radius": "12px", "padding-top": "16px" } } },
      { dom: { selector: ".tombol", style: { "background-color": "rgb(13, 148, 136)" } } },
    ],
  }, {
    title: "Menata portofolio",
    prompt: "`.proyek` jadi grid dua kolom `200px` dengan `gap: 16px`. `.kartu` bersudut `12px` berpadding `16px`. `.tombol` berlatar `var(--brand)`.",
    hint: "`grid-template-columns: 200px 200px`, lalu `var(--brand)` untuk warna.",
    tests: ["Proyek berupa grid dua kolom", "Kartu bersudut dan berpadding", "Tombol memakai warna brand"],
  }, {
    title: "Styling the portfolio",
    prompt: "`.proyek` becomes a two-column `200px` grid with `gap: 16px`. `.kartu` has `12px` corners and `16px` padding. `.tombol` has a `var(--brand)` background.",
    hint: "`grid-template-columns: 200px 200px`, then `var(--brand)` for the color.",
    tests: ["Projects are a two-column grid", "Cards have corners and padding", "The button uses the brand color"],
  }),

  // 13 CSS Modern — fitur-modern lesson
  quiz("css-modern-01", 1, {
    title: "CSS nesting",
    prompt: "Dalam CSS nesting, apa arti `&` di dalam blok selektor?",
    hint: "Bayangkan `&` sebagai pengganti selektor yang sedang dibuka.",
    options: [
      ["Selektor anak langsung", "`>` yang berfungsi sebagai anak langsung."],
      ["Selektor induk saat ini", "Betul. `&:hover` sama dengan menulis `.induk:hover` di luar."],
      ["Semua elemen", "Itu `*`."],
      ["Selektor sibling", "Itu `+` atau `~`."],
    ],
  }, {
    title: "CSS nesting",
    prompt: "In CSS nesting, what does `&` mean inside a selector block?",
    hint: "Think of `&` as a stand-in for the selector being opened.",
    options: [
      ["The direct child selector", "`>` selects direct children."],
      ["The current parent selector", "Right. `&:hover` is the same as writing `.parent:hover` outside."],
      ["All elements", "That's `*`."],
      ["The sibling selector", "That's `+` or `~`."],
    ],
  }),

  blank("css-modern-02", ".kartu {\n  background: white;\n  [[0]] {\n    font-size: 18px;\n  }\n  [[1]]:hover {\n    box-shadow: 0 4px 8px rgba(0,0,0,.1);\n  }\n}", [["h2", "h3"], ["&"]], {
    title: "Nesting elemen dan pseudo",
    prompt: "Tulis `h2` anak di dalam `.kartu`, dan beri shadow saat `.kartu` di-hover dengan `&`.",
    hint: "Elemen anak ditulis langsung. Pseudo-class induk butuh `&`.",
    explain: "Tanpa `&`, nama tag diasumsikan sebagai keturunan. Dengan `&`, pseudo-class ditempel ke selektor induk.",
  }, {
    title: "Nesting elements and pseudo",
    prompt: "Write a child `h2` inside `.card`, and add a shadow when `.card` is hovered using `&`.",
    hint: "Child elements are written directly. The parent's pseudo-class needs `&`.",
    explain: "Without `&`, a tag name is treated as a descendant. With `&`, the pseudo-class attaches to the parent selector.",
  }),

  challenge("css-modern-03", "html", {
    starter: "<style>\n  :root { --brand: #7c3aed; }\n  /* Use aspect-ratio to give .video a 16/9 ratio and --brand for its background */\n</style>\n\n<div class=\"video\">16:9</div>\n",
    solution: "<style>\n  :root { --brand: #7c3aed; }\n  .video { aspect-ratio: 16 / 9; background: var(--brand); display: flex; align-items: center; justify-content: center; color: white; border-radius: 8px; }\n</style>\n\n<div class=\"video\">16:9</div>\n",
    checks: [
      { dom: { selector: ".video", style: { "aspect-ratio": "16 / 9" } } },
      { dom: { selector: ".video", style: { "background-color": "rgb(124, 58, 237)" } } },
      { dom: { selector: ".video", style: { display: "flex" } } },
    ],
  }, {
    title: "Rasio aspek dan variabel",
    prompt: "`.video` harus punya `aspect-ratio: 16 / 9` dan latar `var(--brand)` (ungu dari `:root`). Beri juga `display: flex`.",
    hint: "`aspect-ratio: 16 / 9` dan `background: var(--brand)`.",
    tests: ["Rasio aspek 16/9", "Latar berwarna ungu dari variabel", "Display flex"],
  }, {
    title: "Aspect ratio and variables",
    prompt: "`.video` must have `aspect-ratio: 16 / 9` and a `var(--brand)` background (purple from `:root`). Also give it `display: flex`.",
    hint: "`aspect-ratio: 16 / 9` and `background: var(--brand)`.",
    tests: ["16/9 aspect ratio", "Purple background from variable", "Display flex"],
  }),
];
export default pack;
