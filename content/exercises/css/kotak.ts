import { ask, build, gap, order } from "@/lib/exercise-pack";

/** Modules 4 to 7: colours, units, the box, text and decoration. */
export const kotak = [
  ask(
    "css-warna-05",
    ["Versi yang lebih gelap", "A darker version"],
    ["Warna tombolmu `hsl(26 90% 40%)`. Kamu mau versi lebih gelap untuk `:hover`. Mana yang tepat?", "Your button is `hsl(26 90% 40%)`. You want a darker version for `:hover`. Which is right?"],
    ["Angka terakhir adalah terang: 0% hitam, 100% putih.", "The last number is lightness: 0% black, 100% white."],
    [
      [["`hsl(26 90% 30%)`", "`hsl(26 90% 30%)`"], ["Warnanya sama, hanya terangnya yang turun.", "The same hue, only less light."]],
      [["`hsl(26 90% 60%)`", "`hsl(26 90% 60%)`"], ["Itu lebih terang.", "That is lighter."]],
      [["`hsl(16 90% 40%)`", "`hsl(16 90% 40%)`"], ["Itu mengganti warnanya, menjadi lebih merah.", "That changes the hue towards red."]],
      [["`hsl(26 40% 40%)`", "`hsl(26 40% 40%)`"], ["Itu membuatnya lebih pucat, bukan lebih gelap.", "That makes it duller, not darker."]],
    ],
  ),
  gap(
    "css-warna-06",
    [
      ["Hex dan tembus pandang", "Hex and see-through"],
      ["Tulis merah penuh dalam hex enam angka, lalu lengkapi hitam yang 50% tembus pandang.", "Write full red as six-digit hex, then complete a black that is 50% see-through."],
      ["Urutannya merah, hijau, biru. `ff` penuh, `00` kosong. Tembus pandang ditulis setelah garis miring.", "The order is red, green, blue. `ff` is full, `00` none. See-through goes after a slash."],
      ["`#ff0000` berarti merah penuh, tanpa hijau dan biru.", "`#ff0000` means full red with no green or blue."],
    ],
    "h1 { color: [[0]]; }\n.shade { background: hsl(0 0% 0% [[1]] 50%); }",
    [["#ff0000", "#FF0000", "#f00", "#F00"], ["/"]],
  ),
  build(
    "css-warna-07",
    [
      ["Tulisan yang terbaca", "Text you can read"],
      ["Labelnya hampir tidak terbaca. Beri latar `#7c2d12` dan tulisan `white`. Hapus `opacity`-nya, supaya tulisannya tidak ikut pudar.", "The label is almost unreadable. Give it the background `#7c2d12` and `white` text. Remove the `opacity` so the text does not fade."],
      ["Tiga perubahan di satu aturan: dua warna diganti, satu baris dihapus.", "Three changes in one rule: two colours replaced, one line removed."],
      ["Putih di atas cokelat tua jauh melewati batas 4,5 banding 1.", "White on dark brown is far above the limit of 4.5 to 1."],
    ],
    '<style>\n  .label {\n    background: #fde68a;\n    color: #fef3c7;\n    opacity: 0.6;\n  }\n</style>\n\n<span class="label">Promo</span>\n',
    '<style>\n  .label {\n    background: #7c2d12;\n    color: white;\n  }\n</style>\n\n<span class="label">Promo</span>\n',
    [
      [["Latarnya `#7c2d12`", "The background is `#7c2d12`"], { selector: ".label", style: { "background-color": "rgb(124, 45, 18)" } }],
      [["Tulisannya putih", "The text is white"], { selector: ".label", style: { color: "rgb(255, 255, 255)" } }],
      [["Tidak pudar lagi", "It is no longer faded"], { selector: ".label", style: { opacity: "1" } }],
    ],
  ),

  ask(
    "css-unit-05",
    ["Huruf yang bisa membesar", "Text that can grow"],
    ["Ibu Rani memperbesar huruf di pengaturan browsernya. Satuan mana yang membuat teks tokomu ikut membesar?", "Rani's mother enlarges text in the browser settings. Which unit makes your shop's text follow?"],
    ["Pilih yang dihitung dari ukuran huruf halaman.", "Choose the one based on the page's font size."],
    [
      [["`rem`", "`rem`"], ["`1rem` mengikuti ukuran huruf yang dipilih pengguna.", "`1rem` follows the size the user chose."]],
      [["`px`", "`px`"], ["Piksel tetap, jadi pengaturannya diabaikan.", "Pixels are fixed, so the setting is ignored."]],
      [["`vh`", "`vh`"], ["Itu mengikuti tinggi layar.", "That follows the height of the screen."]],
      [["Tanpa satuan", "No unit"], ["Ukuran huruf tanpa satuan tidak berlaku.", "A font size without a unit is not valid."]],
    ],
  ),
  gap(
    "css-unit-06",
    [
      ["Ada batasnya", "With a limit"],
      ["Isi: judul minimal `1.5rem` dan maksimal `3rem`, lebar `main` yang **lebih kecil** dari dua pilihan, lalu hitungan lebar dikurangi `2rem`.", "Fill in: a title of at least `1.5rem` and at most `3rem`, a `main` width that is the **smaller** of two, then a width minus `2rem`."],
      ["Tiga fungsi: clamp untuk menjepit, min untuk yang terkecil, calc untuk menghitung.", "Three functions: clamp to hold between, min for the smallest, calc to calculate."],
      ["`clamp()` butuh tiga nilai: terkecil, ideal, terbesar.", "`clamp()` takes three values: smallest, ideal, largest."],
    ],
    "h1 { font-size: [[0]](1.5rem, 5vw, 3rem); }\nmain { width: [[1]](100%, 60rem); }\naside { width: [[2]](100% - 2rem); }",
    [["clamp"], ["min"], ["calc"]],
  ),
  build(
    "css-unit-07",
    [
      ["Hitung sisanya", "Work out the rest"],
      ["Buat judulnya `2rem`, dan `.main` selebar induknya **dikurangi** 100 piksel dengan `calc()`. Induknya 500 piksel.", "Set the title to `2rem`, and make `.main` as wide as its parent **minus** 100 pixels with `calc()`. The parent is 500 pixels wide."],
      ["Tanda kurang di dalam `calc()` harus diapit spasi.", "The minus sign in `calc()` needs a space on both sides."],
      ["`calc(100% - 100px)` tetap benar walaupun induknya berubah.", "`calc(100% - 100px)` stays right even if the parent changes."],
    ],
    '<style>\n  .page { width: 500px; }\n  h1 { font-size: 20px; }\n  .main { background: gold; }\n</style>\n\n<div class="page">\n  <h1>Rani</h1>\n  <div class="main">Menu</div>\n</div>\n',
    '<style>\n  .page { width: 500px; }\n  h1 { font-size: 2rem; }\n  .main { background: gold; width: calc(100% - 100px); }\n</style>\n\n<div class="page">\n  <h1>Rani</h1>\n  <div class="main">Menu</div>\n</div>\n',
    [
      [["Judulnya 32 piksel (2 × 16)", "The title is 32 pixels (2 × 16)"], { selector: "h1", style: { "font-size": "32px" } }],
      [["Lebar `.main` 400 piksel", "`.main` is 400 pixels wide"], { selector: ".main", style: { width: "400px" } }],
      [["Lebar induknya tetap 500 piksel", "The parent is still 500 pixels wide"], { selector: ".page", style: { width: "500px" } }],
    ],
  ),

  ask(
    "css-box-05",
    ["Tulisan menempel ke garis", "Text touching the border"],
    ["Tulisan di kartu menempel ke garisnya. Properti mana yang memberi jarak di antara keduanya?", "The text in a card touches its border. Which property adds space between them?"],
    ["Jaraknya ada di **dalam** garis.", "The space is **inside** the border."],
    [
      [["`padding`", "`padding`"], ["Seperti bantalan di dalam kardus.", "Like the cushioning inside a parcel."]],
      [["`margin`", "`margin`"], ["Itu jarak di luar garis, ke elemen lain.", "That is the space outside, to other elements."]],
      [["`border`", "`border`"], ["Itu garisnya sendiri.", "That is the line itself."]],
      [["`width`", "`width`"], ["Kotaknya melebar, tapi tulisannya tetap menempel di kiri.", "The box gets wider but the text still touches on the left."]],
    ],
  ),
  gap(
    "css-box-06",
    [
      ["Kartu di tengah", "A card in the middle"],
      ["Isi: jarak di dalam 8 piksel atas-bawah dan 16 piksel kiri-kanan, batas lebar `600px`, lalu nilai yang menaruhnya di tengah.", "Fill in: 8 pixels of inner space top and bottom and 16 left and right, a width limit of `600px`, then the value that centres it."],
      ["Dua angka: atas-bawah dulu, lalu kiri-kanan. Sisa ruang dibagi otomatis.", "Two numbers: top and bottom first, then left and right. The leftover space is shared automatically."],
      ["`margin: 0 auto` hanya bekerja kalau lebarnya dibatasi.", "`margin: 0 auto` only works when the width is limited."],
    ],
    ".card {\n  padding: [[0]];\n  [[1]]: 600px;\n  margin: 0 [[2]];\n}",
    [["8px 16px"], ["max-width"], ["auto"]],
  ),
  build(
    "css-box-07",
    [
      ["Beri ruang bernapas", "Room to breathe"],
      ["Beri `.card`: `padding` 20 piksel, garis `2px solid gray`, dan jarak **bawah** 24 piksel ke kartu berikutnya.", "Give `.card` 20 pixels of `padding`, a `2px solid gray` border and 24 pixels of space **below**, to the next card."],
      ["Jarak ke elemen lain adalah `margin`. Untuk satu sisi, tambahkan nama sisinya.", "Space to other elements is `margin`. For one side, add the name of that side."],
      ["`padding` di dalam garis, `margin` di luarnya.", "`padding` is inside the border, `margin` outside."],
    ],
    '<style>\n  .card {\n    background: #fef3c7;\n  }\n</style>\n\n<div class="card">Nastar</div>\n<div class="card">Bolu</div>\n',
    '<style>\n  .card {\n    background: #fef3c7;\n    padding: 20px;\n    border: 2px solid gray;\n    margin-bottom: 24px;\n  }\n</style>\n\n<div class="card">Nastar</div>\n<div class="card">Bolu</div>\n',
    [
      [["`padding` 20 piksel di semua sisi", "20 pixels of `padding` on every side"], { selector: ".card", style: { "padding-top": "20px", "padding-right": "20px", "padding-bottom": "20px", "padding-left": "20px" } }],
      [["Garisnya `2px solid gray`", "The border is `2px solid gray`"], { selector: ".card", style: { "border-top-width": "2px", "border-top-style": "solid", "border-top-color": "rgb(128, 128, 128)" } }],
      [["Jarak bawah 24 piksel", "24 pixels below"], { selector: ".card", style: { "margin-bottom": "24px" } }],
      [["Tidak ada jarak di atas", "No space above"], { selector: ".card", style: { "margin-top": "0px" } }],
    ],
  ),

  ask(
    "css-sizing-05",
    ["Berapa lebarnya?", "How wide is it?"],
    ["Sebuah kotak: `width: 300px; padding: 20px; border: 5px solid;`, tanpa `box-sizing`. Berapa lebarnya di layar?", "A box has `width: 300px; padding: 20px; border: 5px solid;` and no `box-sizing`. How wide is it on screen?"],
    ["Tambahkan kiri **dan** kanan.", "Add the left **and** the right."],
    [
      [["350px", "350px"], ["300 + 20 + 20 + 5 + 5.", "300 + 20 + 20 + 5 + 5."]],
      [["300px", "300px"], ["Itu hasilnya dengan `border-box`.", "That is the result with `border-box`."]],
      [["325px", "325px"], ["Itu baru satu sisi.", "That counts only one side."]],
      [["340px", "340px"], ["Garisnya belum dihitung.", "The border is not counted yet."]],
    ],
  ),
  gap(
    "css-sizing-06",
    [
      ["Aturan di awal proyek", "The rule every project starts with"],
      ["Lengkapi aturan yang membuat `width` sudah termasuk `padding` dan `border`, lalu buat tabel bisa digeser hanya kalau perlu.", "Complete the rule that makes `width` include `padding` and `border`, then let a table scroll only when needed."],
      ["Ukurannya dihitung sampai tepi garis. Untuk geseran, biarkan browser memutuskan otomatis.", "The size is measured up to the edge of the border. For scrolling, let the browser decide."],
      ["`overflow: auto` memberi geseran hanya kalau isinya tidak muat.", "`overflow: auto` scrolls only when the content does not fit."],
    ],
    "*, *::before, *::after {\n  [[0]]: [[1]];\n}\n\n.table-wrap {\n  overflow-x: [[2]];\n}",
    [["box-sizing"], ["border-box"], ["auto"]],
  ),
  build(
    "css-sizing-07",
    [
      ["Dua kolom yang muat", "Two columns that fit"],
      ["Setiap kolom harus tepat 150 piksel **termasuk** `padding`, dan teks panjang di `.note` harus bisa digeser, bukan tumpah. Jangan ubah angka yang sudah ada.", "Each column must be exactly 150 pixels wide **including** its `padding`, and the long text in `.note` must scroll, not spill. Do not change the existing numbers."],
      ["Tambahkan satu properti di `.col` dan satu di `.note`.", "Add one property to `.col` and one to `.note`."],
      ["Dengan `border-box`, angka yang kamu tulis adalah lebar yang kamu lihat.", "With `border-box`, the number you write is the width you see."],
    ],
    '<style>\n  .col { width: 150px; padding: 20px; background: gold; }\n  .note { width: 150px; height: 40px; }\n</style>\n\n<div class="col">Nastar</div>\n<div class="note">Rani Rani Rani Rani Rani Rani Rani Rani Rani Rani Rani Rani</div>\n',
    '<style>\n  .col { width: 150px; padding: 20px; background: gold; box-sizing: border-box; }\n  .note { width: 150px; height: 40px; overflow: auto; }\n</style>\n\n<div class="col">Nastar</div>\n<div class="note">Rani Rani Rani Rani Rani Rani Rani Rani Rani Rani Rani Rani</div>\n',
    [
      [["`.col` memakai `border-box`", "`.col` uses `border-box`"], { selector: ".col", style: { "box-sizing": "border-box" } }],
      [["Lebar dan `padding` `.col` tidak berubah", "The width and `padding` of `.col` did not change"], { selector: ".col", style: { width: "150px", "padding-left": "20px" } }],
      [["`.note` bisa digeser", "`.note` scrolls"], { selector: ".note", style: { "overflow-y": "auto" } }],
      [["Tinggi `.note` tetap 40 piksel", "`.note` is still 40 pixels tall"], { selector: ".note", style: { height: "40px" } }],
    ],
  ),

  ask(
    "css-font-05",
    ["Kenapa ada `sans-serif`?", "Why is `sans-serif` there?"],
    ["Rani menulis `font-family: \"Fredoka\", sans-serif;`. Kapan `sans-serif` dipakai?", "Rani writes `font-family: \"Fredoka\", sans-serif;`. When is `sans-serif` used?"],
    ["Daftarnya dibaca dari kiri.", "The list is read from the left."],
    [
      [["Kalau Fredoka tidak bisa dimuat", "When Fredoka cannot load"], ["Browser memakai font pertama yang tersedia.", "The browser uses the first font available."]],
      [["Untuk judul, Fredoka untuk teks", "For titles, with Fredoka for text"], ["Satu aturan berlaku untuk elemen yang sama.", "One rule applies to the same element."]],
      [["Untuk huruf tebal", "For bold letters"], ["Ketebalan diatur dengan `font-weight`.", "Weight is set with `font-weight`."]],
      [["Tidak pernah, itu komentar", "Never, it is a comment"], ["Itu nama keluarga font umum, sebagai cadangan.", "It is a general font family, used as a backup."]],
    ],
  ),
  gap(
    "css-font-06",
    [
      ["Teks yang nyaman", "Comfortable text"],
      ["Isi properti untuk: daftar font, jarak antarbaris, dan ketebalan.", "Fill in the properties for the list of fonts, the space between lines and the thickness."],
      ["Ketiganya: keluarga font, tinggi baris, berat font, dalam bahasa Inggris.", "They are the font's family, the height of a line and the font's weight."],
      ["`line-height` tanpa satuan menyesuaikan dengan ukuran hurufnya.", "A `line-height` without a unit adapts to the text size."],
    ],
    "body {\n  [[0]]: Georgia, serif;\n  [[1]]: 1.6;\n}\n\nh1 {\n  [[2]]: 700;\n}",
    [["font-family"], ["line-height"], ["font-weight"]],
  ),
  build(
    "css-font-07",
    [
      ["Atur huruf halaman", "Set the page's text"],
      ["Di `body`: font `Georgia, serif`, ukuran `18px`, dan `line-height` 1.5. Judulnya `line-height` 1.2.", "On `body`: the font `Georgia, serif`, a size of `18px` and a `line-height` of 1.5. The title gets a `line-height` of 1.2."],
      ["Paragraf mewarisi dari `body`. Judul butuh aturannya sendiri.", "The paragraph inherits from `body`. The title needs its own rule."],
      ["18 × 1,5 = 27 piksel untuk teks, 40 × 1,2 = 48 piksel untuk judul.", "18 × 1.5 = 27 pixels for text, 40 × 1.2 = 48 pixels for the title."],
    ],
    "<style>\n  h1 { font-size: 40px; }\n</style>\n\n<h1>Rani</h1>\n<p>Nastar, bolu, donat.</p>\n",
    "<style>\n  body { font-family: Georgia, serif; font-size: 18px; line-height: 1.5; }\n  h1 { font-size: 40px; line-height: 1.2; }\n</style>\n\n<h1>Rani</h1>\n<p>Nastar, bolu, donat.</p>\n",
    [
      [["Font halaman `Georgia, serif`", "The page's font is `Georgia, serif`"], { selector: "body", style: { "font-family": "Georgia, serif" } }],
      [["Teksnya 18 piksel", "The text is 18 pixels"], { selector: "p", style: { "font-size": "18px" } }],
      [["Jarak baris teks 27 piksel", "Text lines are 27 pixels apart"], { selector: "p", style: { "line-height": "27px" } }],
      [["Jarak baris judul 48 piksel", "Title lines are 48 pixels apart"], { selector: "h1", style: { "line-height": "48px" } }],
    ],
  ),

  ask(
    "css-teks-05",
    ["Taruh kotaknya di tengah", "Centre the box"],
    ["`.card` lebarnya 300 piksel. `text-align: center` di `.card` hanya memindahkan tulisannya. Bagaimana memindahkan **kotaknya** ke tengah?", "`.card` is 300 pixels wide. `text-align: center` on `.card` only moves its text. How do you move the **box** to the middle?"],
    ["Bagi sisa ruang di kiri dan kanan sama rata.", "Share the leftover space equally on both sides."],
    [
      [["`margin: 0 auto`", "`margin: 0 auto`"], ["`auto` membagi sisa ruang di luar kotak.", "`auto` shares the space outside the box."]],
      [["`text-align: middle`", "`text-align: middle`"], ["Nilai itu tidak ada.", "That value does not exist."]],
      [["`padding: 0 auto`", "`padding: 0 auto`"], ["`padding` tidak menerima `auto`.", "`padding` does not accept `auto`."]],
      [["`letter-spacing: auto`", "`letter-spacing: auto`"], ["Itu untuk jarak antarhuruf.", "That is for the gap between letters."]],
    ],
  ),
  gap(
    "css-teks-06",
    [
      ["Potong dengan titik-titik", "Shorten with dots"],
      ["Lengkapi tiga baris yang memotong nama panjang: jangan pindah baris, sembunyikan kelebihannya, lalu beri titik-titik.", "Complete the three lines that shorten a long name: do not wrap, hide the rest, then add dots."],
      ["Tanda titik-titik dalam bahasa Inggris disebut ellipsis.", "The dots are called an ellipsis."],
      ["Kalau satu saja hilang, titik-titiknya tidak muncul.", "If one of them is missing, the dots do not appear."],
    ],
    ".name {\n  white-space: [[0]];\n  overflow: [[1]];\n  text-overflow: [[2]];\n}",
    [["nowrap"], ["hidden", "clip"], ["ellipsis"]],
  ),
  build(
    "css-teks-07",
    [
      ["Harga lama dan menu", "Old prices and a menu"],
      ["Buat `h1` rata tengah, `.old` tercoret, dan link **di `nav` saja** tanpa garis bawah.", "Centre the `h1`, cross out `.old`, and remove the underline from links **in `nav` only**."],
      ["Dua yang terakhir memakai properti yang sama dengan nilai berbeda.", "The last two use the same property with different values."],
      ["Link di dalam paragraf tetap bergaris, jadi mudah ditemukan.", "The link in the paragraph keeps its underline, so it is easy to spot."],
    ],
    '<style>\n\n</style>\n\n<nav><a href="#menu">Menu</a></nav>\n<h1>Rani</h1>\n<p><span class="old">60</span> 50 <a href="#info">Info</a></p>\n',
    '<style>\n  h1 { text-align: center; }\n  .old { text-decoration: line-through; }\n  nav a { text-decoration: none; }\n</style>\n\n<nav><a href="#menu">Menu</a></nav>\n<h1>Rani</h1>\n<p><span class="old">60</span> 50 <a href="#info">Info</a></p>\n',
    [
      [["Judulnya rata tengah", "The title is centred"], { selector: "h1", style: { "text-align": "center" } }],
      [["Harga lama tercoret", "The old price is crossed out"], { selector: ".old", style: { "text-decoration-line": "line-through" } }],
      [["Link di `nav` tanpa garis bawah", "The link in `nav` has no underline"], { selector: "nav a", style: { "text-decoration-line": "none" } }],
      [["Link di paragraf tetap bergaris bawah", "The link in the paragraph keeps its underline"], { selector: "p a", style: { "text-decoration-line": "underline" } }],
    ],
  ),

  ask(
    "css-bg-05",
    ["Foto kue di menu", "Cake photos on the menu"],
    ["Setiap kue di daftar menu punya foto. Kenapa memakai `<img>`, bukan `background-image`?", "Each cake on the menu has a photo. Why use `<img>` and not `background-image`?"],
    ["Pikirkan orang yang memakai pembaca layar.", "Think of someone using a screen reader."],
    [
      [["Fotonya isi halaman dan butuh `alt`", "The photo is content and needs an `alt`"], ["Latar CSS tidak punya `alt`, jadi hanya untuk hiasan.", "CSS backgrounds have no `alt`, so they are for decoration only."]],
      [["Latar CSS tidak bisa menampilkan foto", "CSS backgrounds cannot show photos"], ["Bisa, dengan `url()`.", "They can, with `url()`."]],
      [["`<img>` selalu lebih cepat", "`<img>` is always faster"], ["Kecepatannya tergantung ukuran filenya.", "Speed depends on the file size."]],
      [["Latar hanya boleh satu per halaman", "A page may have only one background"], ["Setiap elemen boleh punya latar sendiri.", "Every element may have its own."]],
    ],
  ),
  gap(
    "css-bg-06",
    [
      ["Foto yang memenuhi kotak", "A photo that fills the box"],
      ["Isi: fungsi untuk alamat gambar, nilai yang **memenuhi** kotak walaupun tepinya terpotong, dan nilai yang mempertahankan bagian tengah.", "Fill in: the function for an image's address, the value that **fills** the box even if edges are cut, and the value that keeps the middle."],
      ["Lawannya contain, yang memperlihatkan seluruh gambar.", "Its opposite is contain, which shows the whole image."],
      ["`cover` memenuhi, `contain` memperlihatkan semuanya.", "`cover` fills, `contain` shows everything."],
    ],
    '.hero {\n  background-image: [[0]]("hero.jpg");\n  background-size: [[1]];\n  background-position: [[2]];\n}',
    [["url"], ["cover"], ["center"]],
  ),
  build(
    "css-bg-07",
    [
      ["Bagian pembuka", "The opening section"],
      ["Beri `.hero` gradasi `linear-gradient(to right, rgb(124, 45, 18), rgb(180, 83, 9))`, tulisan `white`, `padding` 40 piksel, dan `background-color` cadangan `rgb(124, 45, 18)`.", "Give `.hero` the gradient `linear-gradient(to right, rgb(124, 45, 18), rgb(180, 83, 9))`, `white` text, 40 pixels of `padding` and the backup `background-color` `rgb(124, 45, 18)`."],
      ["Gradasi dipasang di `background-image`. Kalau memakai `background`, tulis `background-color` **setelahnya**.", "The gradient goes in `background-image`. If you use `background`, write `background-color` **after** it."],
      ["Warna cadangan terlihat kalau gambar latarnya gagal dimuat.", "The backup colour shows if the background image fails to load."],
    ],
    '<style>\n\n</style>\n\n<section class="hero">\n  <h1>Rani</h1>\n</section>\n',
    '<style>\n  .hero {\n    background-color: rgb(124, 45, 18);\n    background-image: linear-gradient(to right, rgb(124, 45, 18), rgb(180, 83, 9));\n    color: white;\n    padding: 40px;\n  }\n</style>\n\n<section class="hero">\n  <h1>Rani</h1>\n</section>\n',
    [
      [["Gradasinya dari kiri ke kanan", "The gradient runs left to right"], { selector: ".hero", style: { "background-image": "linear-gradient(to right, rgb(124, 45, 18), rgb(180, 83, 9))" } }],
      [["Ada warna cadangan", "There is a backup colour"], { selector: ".hero", style: { "background-color": "rgb(124, 45, 18)" } }],
      [["Judulnya putih", "The title is white"], { selector: ".hero h1", style: { color: "rgb(255, 255, 255)" } }],
      [["`padding` 40 piksel", "40 pixels of `padding`"], { selector: ".hero", style: { "padding-top": "40px", "padding-left": "40px" } }],
    ],
  ),

  ask(
    "css-border-05",
    ["Garisnya tidak muncul", "The border does not show"],
    ["`border: 2px firebrick;` tidak menampilkan garis. Apa yang kurang?", "`border: 2px firebrick;` shows no line. What is missing?"],
    ["Garis butuh tiga hal: tebal, gaya, warna.", "A border needs three things: thickness, style and colour."],
    [
      [["Gayanya, misalnya `solid`", "The style, such as `solid`"], ["Tanpa gaya, bawaannya `none`, jadi tidak digambar.", "Without a style the default is `none`, so nothing is drawn."]],
      [["Sudutnya, misalnya `12px`", "The corner, such as `12px`"], ["Sudut diatur terpisah dengan `border-radius`.", "Corners are set separately with `border-radius`."]],
      [["Tanda `#` di depan warnanya", "A `#` before the colour"], ["`firebrick` adalah nama warna yang sah.", "`firebrick` is a valid colour name."]],
      [["Properti `outline`", "The `outline` property"], ["`outline` adalah garis lain di luar `border`.", "`outline` is another line, outside the `border`."]],
    ],
  ),
  order(
    "css-border-06",
    [
      ["Kartu dari dalam ke luar", "A card from the inside out"],
      ["Susun aturan kartunya mengikuti lapisannya: jarak dalam, garis, sudut bulat, lalu bayangan.", "Build the card's rule layer by layer: inner space, border, round corners, then the shadow."],
      ["Bayangan ada paling luar, jadi ditulis terakhir.", "The shadow is outermost, so it comes last."],
      ["Urutan ini tidak wajib bagi browser, tapi memudahkan orang membacanya.", "Browsers do not need this order, but it makes the rule easier to read."],
    ],
    [".card {", "  padding: 16px;", "  border: 1px solid gray;", "  border-radius: 12px;", "  box-shadow: 0 4px 12px rgb(0 0 0 / 12%);", "}"],
  ),
  build(
    "css-border-07",
    [
      ["Foto bulat", "A round photo"],
      ["Jadikan `.photo` lingkaran 100 × 100 piksel dengan garis `4px solid gold`. Lebar 100 piksel sudah termasuk garisnya.", "Turn `.photo` into a circle of 100 × 100 pixels with a `4px solid gold` border. The 100 pixels include the border."],
      ["Lingkaran butuh lebar dan tinggi yang sama, lalu sudut 50%.", "A circle needs equal width and height, then corners of 50%."],
      ["Kalau lebar dan tingginya berbeda, `50%` menghasilkan bentuk lonjong.", "If width and height differ, `50%` makes an oval."],
    ],
    '<style>\n  .photo {\n    box-sizing: border-box;\n    width: 160px;\n    height: 100px;\n    background: firebrick;\n  }\n</style>\n\n<div class="photo"></div>\n',
    '<style>\n  .photo {\n    box-sizing: border-box;\n    width: 100px;\n    height: 100px;\n    background: firebrick;\n    border: 4px solid gold;\n    border-radius: 50%;\n  }\n</style>\n\n<div class="photo"></div>\n',
    [
      [["Lebar dan tingginya 100 piksel", "It is 100 by 100 pixels"], { selector: ".photo", style: { width: "100px", height: "100px" } }],
      [["Sudutnya 50%", "Its corners are 50%"], { selector: ".photo", style: { "border-top-left-radius": "50%", "border-bottom-right-radius": "50%" } }],
      [["Garisnya `4px solid gold`", "Its border is `4px solid gold`"], { selector: ".photo", style: { "border-top-width": "4px", "border-top-style": "solid", "border-top-color": "rgb(255, 215, 0)" } }],
    ],
  ),
];
