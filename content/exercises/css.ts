import { arrange, blank, challenge, quiz } from "@/lib/exercise-pack";

// css course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("css-pengenalan-01", 1, {
    title: "Bagian aturan",
    prompt: "Di aturan `h1 { color: teal; }`, kata `color` disebut...",
    hint: "Yang diubah, bukan siapa yang diubah.",
    options: [
      ["Selektor", "Selektornya adalah h1."],
      ["Properti", "Betul. Properti adalah apa yang diubah; teal adalah nilainya."],
      ["Nilai", "Nilainya adalah teal."],
      ["Tag", "Tag adalah istilah HTML."],
    ],
  }, {
    title: "Parts of a rule",
    prompt: "In the rule `h1 { color: teal; }`, the word `color` is the...",
    hint: "What changes, not who changes.",
    options: [
      ["Selector", "The selector is h1."],
      ["Property", "Right. The property is what changes; teal is the value."],
      ["Value", "The value is teal."],
      ["Tag", "Tag is an HTML term."],
    ],
  }),
  challenge("css-pengenalan-02", "html", {
    starter: "<style>\n  /* tulis aturanmu di sini */\n</style>\n\n<h1>Kedai Kopi Senja</h1>\n<p>Buka setiap hari pukul 16.00.</p>",
    solution: "<style>\n  h1 { color: red; }\n  p { font-size: 20px; }\n</style>\n\n<h1>Kedai Kopi Senja</h1>\n<p>Buka setiap hari pukul 16.00.</p>",
    checks: [
      { dom: { selector: "h1", style: { color: "rgb(255, 0, 0)" } } },
      { dom: { selector: "p", style: { "font-size": "20px" } } },
      { dom: { selector: "h1", text: "Kedai Kopi Senja" } },
    ],
  }, {
    title: "Aturan pertamamu",
    prompt: "Di dalam tag style, buat judul h1 berwarna red dan paragraf berukuran 20px. Jangan ubah teks HTML-nya.",
    hint: "Dua aturan: satu untuk h1 dengan properti color, satu untuk p dengan font-size.",
    tests: ["Judul h1 berwarna merah", "Paragraf berukuran 20px", "Teks judul tidak berubah"],
  }, {
    title: "Your first rules",
    prompt: "Inside the style tag, make the h1 heading red and the paragraph 20px. Don't change the HTML text.",
    hint: "Two rules: one for h1 with the color property, one for p with font-size.",
    tests: ["The h1 heading is red", "The paragraph is 20px", "The heading text is unchanged"],
  }),
  quiz("css-selektor-01", 3, {
    title: "Pilih yang tepat",
    prompt: "Kamu punya 12 tombol yang harus berwarna sama. Selektor paling tepat adalah...",
    hint: "Satu nama yang bisa dipakai banyak elemen.",
    options: [
      ["`#tombol`", "id harus unik, tidak boleh dipakai 12 elemen."],
      ["`*`", "Bintang memilih semua elemen di halaman, bukan hanya tombol."],
      ["Menulis style inline di tiap tombol", "Merepotkan dan sulit diubah nanti."],
      ["`.tombol` (class)", "Betul. Class bisa dipasang di banyak elemen."],
    ],
  }, {
    title: "Pick the right one",
    prompt: "You have 12 buttons that should share a color. The best selector is...",
    hint: "One name many elements can share.",
    options: [
      ["`#button`", "An id must be unique, not shared by 12 elements."],
      ["`*`", "The star picks every element on the page, not just buttons."],
      ["Inline styles on each button", "Tedious and hard to change later."],
      ["`.button` (a class)", "Right. A class can go on many elements."],
    ],
  }),
  blank("css-selektor-02", "[[0]]promo { background: gold; }\n[[1]]judul { font-size: 32px; }\n.menu a[[2]]hover { color: crimson; }", [["."], ["#"], [":"]], {
    title: "Tanda selektor",
    prompt: "Pilih class promo, id judul, dan tautan menu saat ditunjuk kursor.",
    hint: "Titik untuk class, pagar untuk id, titik dua untuk keadaan.",
  }, {
    title: "Selector signs",
    prompt: "Select the promo class, the judul id, and menu links on hover.",
    hint: "A dot for classes, a hash for ids, a colon for states.",
  }),
  quiz("css-warna-01", 0, {
    title: "Satuan ramah pengguna",
    prompt: "Satuan font mana yang ikut membesar saat pengguna memperbesar ukuran teks di browser?",
    hint: "Relatif terhadap ukuran huruf dasar.",
    options: [
      ["`rem`", "Betul. rem mengikuti ukuran font dasar yang diatur pengguna."],
      ["`px`", "px tetap, tidak ikut pengaturan pengguna."],
      ["`pt`", "pt adalah satuan cetak yang tetap."],
      ["`cm`", "cm adalah satuan fisik yang tetap."],
    ],
  }, {
    title: "A user-friendly unit",
    prompt: "Which font unit grows when users enlarge text in their browser?",
    hint: "Relative to the base font size.",
    options: [
      ["`rem`", "Right. rem follows the user's base font size."],
      ["`px`", "px is fixed and ignores user settings."],
      ["`pt`", "pt is a fixed print unit."],
      ["`cm`", "cm is a fixed physical unit."],
    ],
  }),
  challenge("css-warna-02", "html", {
    starter: "<style>\n  /* hias kartu menu */\n</style>\n\n<div class=\"menu\">\n  <h2>Es Kopi Susu</h2>\n  <p class=\"harga\">Rp18.000</p>\n</div>",
    solution: "<style>\n  .menu h2 { text-align: center; }\n  .harga { font-weight: 700; color: green; }\n</style>\n\n<div class=\"menu\">\n  <h2>Es Kopi Susu</h2>\n  <p class=\"harga\">Rp18.000</p>\n</div>",
    checks: [
      { dom: { selector: ".menu h2", style: { "text-align": "center" } } },
      { dom: { selector: ".harga", style: { "font-weight": "700" } } },
      { dom: { selector: ".harga", style: { color: "rgb(0, 128, 0)" } } },
    ],
  }, {
    title: "Kartu menu",
    prompt: "Ratakan judul ke tengah, lalu buat harga tebal (700) dan berwarna green.",
    hint: "text-align untuk perataan, font-weight untuk tebal, color untuk warna.",
    tests: ["Judul rata tengah", "Harga tebal", "Harga berwarna hijau"],
  }, {
    title: "Menu card",
    prompt: "Center the heading, then make the price bold (700) and green.",
    hint: "text-align for alignment, font-weight for bold, color for the color.",
    tests: ["The heading is centered", "The price is bold", "The price is green"],
  }),
  quiz("css-box-01", 2, {
    title: "Lebar asli",
    prompt: "`width: 200px; padding: 20px; border: 4px solid;` tanpa box-sizing. Berapa lebar kotak di layar?",
    hint: "content-box: padding dan border ditambahkan di kiri dan kanan.",
    options: [
      ["200px", "Itu kalau memakai border-box."],
      ["224px", "Padding dan border dihitung di dua sisi."],
      ["248px", "Betul. 200 + 20 + 20 + 4 + 4."],
      ["176px", "Padding tidak mengurangi lebar pada content-box."],
    ],
  }, {
    title: "The real width",
    prompt: "`width: 200px; padding: 20px; border: 4px solid;` with no box-sizing. How wide is the box on screen?",
    hint: "content-box: padding and border are added on both left and right.",
    options: [
      ["200px", "That's with border-box."],
      ["224px", "Padding and border count on both sides."],
      ["248px", "Right. 200 + 20 + 20 + 4 + 4."],
      ["176px", "Padding doesn't subtract from the width in content-box."],
    ],
  }),
  challenge("css-box-02", "html", {
    starter: "<style>\n  .note {\n    background: #fff3b0;\n  }\n</style>\n\n<div class=\"note\">Jangan lupa bawa payung!</div>",
    solution: "<style>\n  .note {\n    background: #fff3b0;\n    box-sizing: border-box;\n    padding: 16px;\n    border: 2px solid #333;\n  }\n</style>\n\n<div class=\"note\">Jangan lupa bawa payung!</div>",
    checks: [
      { dom: { selector: ".note", style: { "padding-top": "16px", "padding-left": "16px" } } },
      { dom: { selector: ".note", style: { "border-top-width": "2px", "border-top-style": "solid" } } },
      { dom: { selector: ".note", style: { "box-sizing": "border-box" } } },
    ],
  }, {
    title: "Catatan berbingkai",
    prompt: "Beri .note padding 16px di semua sisi, border 2px solid, dan box-sizing border-box.",
    hint: "Tiga properti: padding, border, box-sizing.",
    tests: ["Padding 16px", "Border 2px solid", "box-sizing border-box"],
  }, {
    title: "A framed note",
    prompt: "Give .note 16px padding on every side, a 2px solid border, and box-sizing border-box.",
    hint: "Three properties: padding, border, box-sizing.",
    tests: ["16px padding", "2px solid border", "box-sizing border-box"],
  }),
  quiz("css-posisi-01", 1, {
    title: "Patokan absolute",
    prompt: "Badge `position: absolute; top: 0; right: 0;` malah menempel di sudut halaman, bukan di kartunya. Perbaikannya...",
    hint: "absolute mencari induk yang punya position.",
    options: [
      ["Ganti badge jadi position: fixed", "fixed menempel ke layar, makin jauh dari kartu."],
      ["Beri kartu position: relative", "Betul. Kartu menjadi patokan untuk badge."],
      ["Beri badge z-index: 99", "z-index hanya mengatur tumpukan, bukan patokan."],
      ["Ganti top dengan margin-top", "Masalahnya ada di patokan, bukan jaraknya."],
    ],
  }, {
    title: "The absolute anchor",
    prompt: "A badge with `position: absolute; top: 0; right: 0;` sticks to the page corner, not its card. The fix is...",
    hint: "absolute looks for a parent that has a position.",
    options: [
      ["Make the badge position: fixed", "fixed pins to the screen, even further from the card."],
      ["Give the card position: relative", "Right. The card becomes the badge's anchor."],
      ["Give the badge z-index: 99", "z-index only sets stacking, not the anchor."],
      ["Replace top with margin-top", "The problem is the anchor, not the spacing."],
    ],
  }),
  blank("css-posisi-02", ".header {\n  position: [[0]];\n  top: 0;\n}\n.tooltip {\n  display: [[1]];\n}", [["sticky"], ["none"]], {
    title: "Menempel dan sembunyi",
    prompt: "Buat header ikut scroll lalu menempel di atas, dan sembunyikan tooltip sepenuhnya.",
    hint: "Posisi yang \"lengket\", lalu display untuk menghilangkan.",
  }, {
    title: "Stick and hide",
    prompt: "Make the header scroll and then stick to the top, and hide the tooltip completely.",
    hint: "The \"sticky\" position, then the display value that removes it.",
  }),
  quiz("css-flex-01", 0, {
    title: "Tepat di tengah",
    prompt: "Dengan `display: flex` di induk, kombinasi mana yang menaruh anak tepat di tengah kotak?",
    hint: "Satu untuk sumbu utama, satu untuk sumbu silang.",
    options: [
      ["`justify-content: center; align-items: center;`", "Betul. Tengah di kedua sumbu."],
      ["`text-align: center;`", "Itu hanya meratakan teks, tidak vertikal."],
      ["`margin: center;`", "center bukan nilai margin yang sah."],
      ["`justify-content: space-between;`", "Itu mendorong anak ke kedua ujung."],
    ],
  }, {
    title: "Dead center",
    prompt: "With `display: flex` on the parent, which combo puts a child dead center in the box?",
    hint: "One for the main axis, one for the cross axis.",
    options: [
      ["`justify-content: center; align-items: center;`", "Right. Centered on both axes."],
      ["`text-align: center;`", "That only aligns text, not vertically."],
      ["`margin: center;`", "center isn't a valid margin value."],
      ["`justify-content: space-between;`", "That pushes children to both ends."],
    ],
  }),
  challenge("css-flex-02", "html", {
    starter: "<style>\n  nav {\n    background: #264653;\n    color: white;\n    padding: 12px;\n  }\n</style>\n\n<nav>\n  <strong>Logo</strong>\n  <a href=\"#\" style=\"color: white\">Masuk</a>\n</nav>",
    solution: "<style>\n  nav {\n    background: #264653;\n    color: white;\n    padding: 12px;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  }\n</style>\n\n<nav>\n  <strong>Logo</strong>\n  <a href=\"#\" style=\"color: white\">Masuk</a>\n</nav>",
    checks: [
      { dom: { selector: "nav", style: { display: "flex" } } },
      { dom: { selector: "nav", style: { "justify-content": "space-between" } } },
      { dom: { selector: "nav", style: { "align-items": "center" } } },
    ],
  }, {
    title: "Navbar",
    prompt: "Jadikan nav flexbox: logo di kiri, tautan di kanan, keduanya sejajar di tengah secara vertikal.",
    hint: "display flex, lalu justify-content untuk dua ujung dan align-items untuk vertikal.",
    tests: ["nav memakai flexbox", "Isi didorong ke dua ujung", "Isi sejajar di tengah vertikal"],
  }, {
    title: "Navbar",
    prompt: "Make nav a flexbox: logo on the left, link on the right, both centered vertically.",
    hint: "display flex, then justify-content for the two ends and align-items for vertical.",
    tests: ["nav uses flexbox", "Items pushed to both ends", "Items centered vertically"],
  }),
  quiz("css-grid-01", 3, {
    title: "Arti fr",
    prompt: "`grid-template-columns: 1fr 2fr;` di wadah selebar 300px (tanpa gap). Berapa lebar kolom kedua?",
    hint: "Sisa ruang dibagi 3 bagian.",
    options: [
      ["100px", "Itu kolom pertama."],
      ["150px", "Kolom kedua mendapat dua bagian, bukan setengah."],
      ["300px", "Kedua kolom berbagi 300px."],
      ["200px", "Betul. 300 dibagi 3 = 100 per bagian, kolom kedua 2 bagian."],
    ],
  }, {
    title: "What fr means",
    prompt: "`grid-template-columns: 1fr 2fr;` in a 300px container (no gap). How wide is the second column?",
    hint: "The space is split into 3 shares.",
    options: [
      ["100px", "That's the first column."],
      ["150px", "The second column gets two shares, not half."],
      ["300px", "The two columns share 300px."],
      ["200px", "Right. 300 ÷ 3 = 100 per share, and the second column has 2."],
    ],
  }),
  challenge("css-grid-02", "html", {
    starter: "<style>\n  .gallery div { background: #8ecae6; padding: 20px; }\n</style>\n\n<div class=\"gallery\">\n  <div>1</div><div>2</div><div>3</div><div class=\"big\">4</div>\n</div>",
    solution: "<style>\n  .gallery {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 12px;\n  }\n  .gallery div { background: #8ecae6; padding: 20px; }\n  .big { grid-column: span 2; }\n</style>\n\n<div class=\"gallery\">\n  <div>1</div><div>2</div><div>3</div><div class=\"big\">4</div>\n</div>",
    checks: [
      { dom: { selector: ".gallery", style: { display: "grid" } } },
      { dom: { selector: ".gallery", style: { "row-gap": "12px", "column-gap": "12px" } } },
      { dom: { selector: ".big", style: { "grid-column-start": "span 2" } } },
    ],
  }, {
    title: "Galeri",
    prompt: "Jadikan .gallery grid 3 kolom sama lebar dengan gap 12px, lalu buat .big membentang 2 kolom.",
    hint: "display grid, grid-template-columns dengan repeat, gap, lalu grid-column: span 2.",
    tests: [".gallery memakai grid", "Jarak 12px", ".big membentang 2 kolom"],
  }, {
    title: "Gallery",
    prompt: "Make .gallery a 3-column grid with equal columns and a 12px gap, then make .big span 2 columns.",
    hint: "display grid, grid-template-columns with repeat, gap, then grid-column: span 2.",
    tests: [".gallery uses grid", "12px gap", ".big spans 2 columns"],
  }),
  quiz("css-responsive-01", 2, {
    title: "Mobile-first",
    prompt: "Dengan pendekatan mobile-first, media query yang biasa dipakai untuk menambah kolom di layar lebar adalah...",
    hint: "Gaya dasar untuk HP, lalu tambahan saat layar minimal sekian.",
    options: [
      ["`@media (max-width: 600px)`", "max-width biasa dipakai pada pendekatan desktop-first."],
      ["`@media print`", "Itu untuk tampilan cetak."],
      ["`@media (min-width: 600px)`", "Betul. Mulai 600px ke atas, tambahkan kolom."],
      ["`@media (orientation: portrait)`", "Itu mengecek orientasi, bukan lebar."],
    ],
  }, {
    title: "Mobile-first",
    prompt: "With a mobile-first approach, the media query usually used to add columns on wide screens is...",
    hint: "Base styles for phones, then additions once the screen is at least so wide.",
    options: [
      ["`@media (max-width: 600px)`", "max-width is typical of desktop-first."],
      ["`@media print`", "That's for print layouts."],
      ["`@media (min-width: 600px)`", "Right. From 600px up, add columns."],
      ["`@media (orientation: portrait)`", "That checks orientation, not width."],
    ],
  }),
  blank("css-responsive-02", "@[[0]] (min-width: 768px) {\n  .cards { grid-template-columns: 1fr 1fr; }\n}\nimg {\n  max-width: [[1]];\n  height: auto;\n}", [["media"], ["100%"]], {
    title: "Layar lebar dan gambar",
    prompt: "Tambahkan dua kolom di layar 768px ke atas, dan jaga gambar tidak pernah melebihi wadahnya.",
    hint: "Kata kunci media query, lalu persen penuh.",
  }, {
    title: "Wide screens and images",
    prompt: "Add two columns at 768px and up, and keep images from ever overflowing their container.",
    hint: "The media query keyword, then the full percentage.",
  }),
  quiz("css-animasi-01", 1, {
    title: "Animasi yang ringan",
    prompt: "Properti mana yang paling ringan untuk dianimasikan oleh browser?",
    hint: "Yang tidak membuat tata letak dihitung ulang.",
    options: [
      ["`width` dan `height`", "Mengubah ukuran membuat browser menghitung ulang tata letak."],
      ["`transform` dan `opacity`", "Betul. Keduanya bisa digerakkan tanpa menghitung ulang layout."],
      ["`margin` dan `padding`", "Keduanya juga memicu hitung ulang tata letak."],
      ["`top` dan `left`", "Menggeser lewat top/left lebih berat daripada transform."],
    ],
  }, {
    title: "Lightweight animation",
    prompt: "Which properties are cheapest for the browser to animate?",
    hint: "The ones that don't trigger a layout recalculation.",
    options: [
      ["`width` and `height`", "Changing size makes the browser recalculate layout."],
      ["`transform` and `opacity`", "Right. Both can move without recalculating layout."],
      ["`margin` and `padding`", "Those also trigger layout recalculation."],
      ["`top` and `left`", "Moving with top/left is heavier than transform."],
    ],
  }),
  blank("css-animasi-02", "@[[0]] pulse {\n  50% { transform: scale(1.1); }\n}\n.heart {\n  animation: pulse 1s [[1]];\n}", [["keyframes"], ["infinite"]], {
    title: "Detak jantung",
    prompt: "Definisikan tahapan animasi pulse, lalu buat animasinya berulang terus.",
    hint: "Aturan untuk tahapan animasi, lalu kata \"tanpa batas\".",
  }, {
    title: "Heartbeat",
    prompt: "Define the steps of the pulse animation, then make it repeat forever.",
    hint: "The rule for animation steps, then the word for \"without end\".",
  }),
  quiz("css-variabel-01", 3, {
    title: "Siapa menang",
    prompt: "`.note { color: green; }` dan `#tip { color: red; }`. Elemen `<p class=\"note\" id=\"tip\">` berwarna...",
    hint: "Bandingkan kekuatan id dan class.",
    options: [
      ["Hijau, karena class ditulis duluan", "Urutan hanya penentu kalau kekuatannya sama."],
      ["Hitam, karena bertabrakan", "Salah satu aturan pasti menang."],
      ["Campuran keduanya", "CSS tidak mencampur warna dari dua aturan."],
      ["Merah, karena id lebih spesifik", "Betul. id mengalahkan class."],
    ],
  }, {
    title: "Who wins",
    prompt: "`.note { color: green; }` and `#tip { color: red; }`. The element `<p class=\"note\" id=\"tip\">` is...",
    hint: "Compare the strength of ids and classes.",
    options: [
      ["Green, because the class comes first", "Order only decides when strength is equal."],
      ["Black, because they clash", "One of the rules always wins."],
      ["A mix of both", "CSS doesn't blend colors from two rules."],
      ["Red, because ids are more specific", "Right. An id beats a class."],
    ],
  }),
  challenge("css-variabel-02", "html", {
    starter: "<style>\n  :root {\n    /* buat variabel --brand di sini */\n  }\n  .btn { padding: 10px 16px; }\n  .badge { padding: 2px 8px; }\n</style>\n\n<button class=\"btn\">Beli</button>\n<span class=\"badge\">Baru</span>",
    solution: "<style>\n  :root {\n    --brand: #2a9d8f;\n  }\n  .btn { padding: 10px 16px; background: var(--brand); color: white; }\n  .badge { padding: 2px 8px; background: var(--brand); }\n</style>\n\n<button class=\"btn\">Beli</button>\n<span class=\"badge\">Baru</span>",
    checks: [
      { dom: { selector: ".btn", style: { "background-color": "rgb(42, 157, 143)" } } },
      { dom: { selector: ".badge", style: { "background-color": "rgb(42, 157, 143)" } } },
      { dom: { selector: ".btn", style: { color: "rgb(255, 255, 255)" } } },
    ],
  }, {
    title: "Warna merek",
    prompt: "Buat variabel --brand bernilai #2a9d8f di :root, pakai sebagai latar .btn dan .badge, lalu beri teks .btn warna white.",
    hint: "Tulis --brand: #2a9d8f; di :root, lalu background: var(--brand);",
    tests: ["Latar .btn memakai warna merek", "Latar .badge memakai warna merek", "Teks .btn putih"],
  }, {
    title: "Brand color",
    prompt: "Create a --brand variable set to #2a9d8f in :root, use it as the background of .btn and .badge, then make .btn's text white.",
    hint: "Write --brand: #2a9d8f; in :root, then background: var(--brand);",
    tests: [".btn background uses the brand color", ".badge background uses the brand color", ".btn text is white"],
  }),
  arrange("css-flex-03", [
    ".navbar {",
    "  display: flex;",
    "  justify-content: space-between;",
    "  align-items: center;",
    "}",
  ], {
    title: "Navbar rapi",
    prompt: "Susun aturan CSS yang membuat .navbar jadi flex, menaruh isinya di kedua ujung, dan sejajar di tengah secara vertikal.",
    hint: "Selektor dan kurung kurawal membungkus semuanya; display: flex harus ada supaya dua properti lainnya berlaku.",
  }, {
    title: "A tidy navbar",
    prompt: "Arrange the CSS rule that makes .navbar a flex container, pushes its items to both ends, and centers them vertically.",
    hint: "The selector and braces wrap everything; display: flex must be there for the other two properties to apply.",
  }),
];
export default pack;
