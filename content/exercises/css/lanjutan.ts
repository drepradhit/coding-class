import { ask, build, gap, order } from "@/lib/exercise-pack";

/** Modules 12 to 15: motion, variables, good habits and the final project. */
export const lanjutan = [
  ask(
    "css-transform-05",
    ["Turunnya tiba-tiba", "It drops at once"],
    ["Kartu naik dengan halus saat disentuh mouse, tapi turunnya langsung. Kenapa?", "A card lifts smoothly under the mouse but drops at once. Why?"],
    ["Di aturan mana `transition` ditulis?", "On which rule is the `transition` written?"],
    [
      [["`transition` ditulis di `:hover`", "`transition` is written on `:hover`"], ["Begitu mouse pergi, aturan itu tidak berlaku lagi. Pindahkan ke aturan biasa.", "Once the mouse leaves, that rule no longer applies. Move it to the normal rule."]],
      [["Lamanya terlalu pendek", "It is too short"], ["Kalau begitu, naiknya juga terlihat tiba-tiba.", "Then going up would look sudden too."]],
      [["`transform` hanya bisa naik", "`transform` can only go up"], ["`transform` bekerja ke segala arah.", "`transform` works in every direction."]],
      [["Browser tidak mendukungnya", "The browser does not support it"], ["Naiknya halus, jadi browser mendukung.", "It goes up smoothly, so it is supported."]],
    ],
  ),
  gap(
    "css-transform-06",
    [
      ["Terangkat dengan halus", "A smooth lift"],
      ["Isi: properti yang dihaluskan, lamanya **200 milidetik**, lalu fungsi yang menggeser ke atas.", "Fill in: the property to smooth, a length of **200 milliseconds**, then the function that moves it up."],
      ["Fungsinya menggeser di sumbu Y. Angka minus berarti naik.", "The function moves along the Y axis. A minus number means up."],
      ["Menghaluskan `transform` ringan, jadi tetap lancar di HP murah.", "Smoothing `transform` is light work, so it stays fluid on cheap phones."],
    ],
    ".card {\n  transition: [[0]] [[1]] ease-out;\n}\n\n.card:hover {\n  transform: [[2]](-4px);\n}",
    [["transform"], ["200ms", "0.2s", ".2s"], ["translateY"]],
  ),
  build(
    "css-transform-07",
    [
      ["Label miring", "A tilted label"],
      ["Geser `.label` ke kanan 20 piksel **dan** ke atas 10 piksel dengan `transform`. Beri `transition` untuk `transform` saja, selama 0,3 detik.", "Move `.label` 20 pixels right **and** 10 pixels up with `transform`. Add a `transition` for `transform` only, lasting 0.3 seconds."],
      ["`translate(x, y)` menggeser dua arah sekaligus. Ke atas berarti minus.", "`translate(x, y)` moves in both directions. Up means minus."],
      ["Elemen di sekitarnya tidak ikut bergeser.", "The elements around it do not move."],
    ],
    '<style>\n  .label { width: 80px; background: gold; }\n</style>\n\n<div class="label">Promo</div>\n<p>Nastar</p>\n',
    '<style>\n  .label { width: 80px; background: gold; transform: translate(20px, -10px); transition: transform 0.3s; }\n</style>\n\n<div class="label">Promo</div>\n<p>Nastar</p>\n',
    [
      [["Bergeser 20 ke kanan dan 10 ke atas", "Moved 20 right and 10 up"], { selector: ".label", style: { transform: "matrix(1, 0, 0, 1, 20, -10)" } }],
      [["Hanya `transform` yang dihaluskan", "Only `transform` is smoothed"], { selector: ".label", style: { "transition-property": "transform" } }],
      [["Lamanya 0,3 detik", "It lasts 0.3 seconds"], { selector: ".label", style: { "transition-duration": "0.3s" } }],
      [["Tidak memakai `margin` untuk menggeser", "It does not move with `margin`"], { selector: ".label", style: { "margin-left": "0px", "margin-top": "0px" } }],
    ],
  ),

  ask(
    "css-keyframes-05",
    ["Transisi atau animasi?", "A transition or an animation?"],
    ["Tanda memuat harus berputar terus sejak halaman dibuka, tanpa disentuh. Mana yang kamu pakai?", "A loading sign must keep spinning from the moment the page opens, untouched. What do you use?"],
    ["Siapa yang memulai gerakannya?", "What starts the movement?"],
    [
      [["`animation` dengan `infinite`", "`animation` with `infinite`"], ["Animasi berjalan sendiri dan bisa berulang tanpa akhir.", "An animation runs by itself and can repeat forever."]],
      [["`transition` 1 detik", "A 1-second `transition`"], ["Transisi butuh perubahan, misalnya `:hover`.", "A transition needs a change, such as `:hover`."]],
      [["`transform: rotate(360deg)` saja", "Only `transform: rotate(360deg)`"], ["Itu langsung ke posisi akhir, jadi terlihat diam.", "That jumps to the end position, so it looks still."]],
      [["`:active`", "`:active`"], ["Itu hanya berlaku saat ditekan.", "That only applies while it is pressed."]],
    ],
  ),
  gap(
    "css-keyframes-06",
    [
      ["Berputar tanpa henti", "Spin without end"],
      ["Lengkapi animasi bernama `spin`: kata pembuka langkahnya, namanya di `.loader`, dan kata untuk \"tanpa akhir\".", "Complete the animation called `spin`: the word that opens its steps, its name in `.loader` and the word for \"without end\"."],
      ["Nama di kedua tempat harus sama persis.", "The name must be exactly the same in both places."],
      ["`linear` membuat putarannya rata, tidak tersendat di setiap putaran.", "`linear` keeps the spin even, without slowing down each turn."],
    ],
    "@[[0]] spin {\n  to { transform: rotate(360deg); }\n}\n\n.loader {\n  animation: [[1]] 1s linear [[2]];\n}",
    [["keyframes"], ["spin"], ["infinite"]],
  ),
  build(
    "css-keyframes-07",
    [
      ["Muncul perlahan", "Fade in"],
      ["Langkah animasinya sudah ada. Jalankan `appear` di `h1` selama 0,5 detik, dan pertahankan langkah terakhirnya dengan `both`. Bungkus dengan `@media (prefers-reduced-motion: no-preference)`.", "The animation's steps are there. Run `appear` on the `h1` for 0.5 seconds and keep its last step with `both`. Wrap it in `@media (prefers-reduced-motion: no-preference)`."],
      ["Aturan `h1` ditulis di dalam kurung `@media`.", "The `h1` rule goes inside the braces of `@media`."],
      ["Orang yang meminta sedikit gerakan langsung melihat judulnya.", "People who asked for less movement see the title at once."],
    ],
    "<style>\n  @keyframes appear {\n    from { opacity: 0; }\n    to { opacity: 1; }\n  }\n\n</style>\n\n<h1>Rani</h1>\n",
    "<style>\n  @keyframes appear {\n    from { opacity: 0; }\n    to { opacity: 1; }\n  }\n\n  @media (prefers-reduced-motion: no-preference) {\n    h1 { animation: appear 0.5s both; }\n  }\n</style>\n\n<h1>Rani</h1>\n",
    [
      [["`h1` menjalankan `appear`", "The `h1` runs `appear`"], { selector: "h1", style: { "animation-name": "appear" } }],
      [["Lamanya 0,5 detik", "It lasts 0.5 seconds"], { selector: "h1", style: { "animation-duration": "0.5s" } }],
      [["Langkah terakhirnya dipertahankan", "Its last step is kept"], { selector: "h1", style: { "animation-fill-mode": "both" } }],
    ],
  ),

  ask(
    "css-var-05",
    ["Nama variabel yang baik", "A good variable name"],
    ["Warna utama toko sekarang merah, tapi bisa berganti. Nama mana yang tetap benar setelah diganti?", "The shop's main colour is red now but may change. Which name stays right afterwards?"],
    ["Beri nama menurut gunanya.", "Name it after its job."],
    [
      [["`--brand`", "`--brand`"], ["Namanya tetap benar walaupun warnanya menjadi hijau.", "The name stays true even if the colour becomes green."]],
      [["`--red`", "`--red`"], ["Setelah diganti hijau, namanya membohongi pembaca.", "Once it is green, the name lies to the reader."]],
      [["`--b22222`", "`--b22222`"], ["Itu kode warnanya, bukan gunanya.", "That is its code, not its job."]],
      [["`brand`", "`brand`"], ["Variabel CSS wajib diawali dua strip.", "CSS variables must start with two dashes."]],
    ],
  ),
  gap(
    "css-var-06",
    [
      ["Simpan dan pakai", "Store and use"],
      ["Isi: selektor supaya variabelnya berlaku di seluruh halaman, lalu fungsi yang mengambil nilainya, lalu nilai cadangan `8px`.", "Fill in: the selector that makes the variable work on the whole page, the function that takes its value, then the backup value `8px`."],
      ["Selektornya diawali titik dua dan berarti \"akar\".", "The selector starts with a colon and means the start of the tree."],
      ["Cadangan dipakai kalau variabelnya belum dibuat.", "The backup is used when the variable does not exist."],
    ],
    "[[0]] {\n  --brand: firebrick;\n}\n\nh1 { color: [[1]](--brand); }\n.card { padding: var(--space, [[2]]); }",
    [[":root", "html"], ["var"], ["8px"]],
  ),
  build(
    "css-var-07",
    [
      ["Satu warna, satu tempat", "One colour, one place"],
      ["Simpan `seagreen` sebagai `--brand` di `:root`. Pakai untuk warna `h1` dan latar `.button`. Lalu di `.promo`, ganti **hanya** nilai `--brand` menjadi `firebrick`.", "Store `seagreen` as `--brand` in `:root`. Use it for the `h1` colour and the `.button` background. Then, in `.promo`, change **only** the value of `--brand` to `firebrick`."],
      ["`.promo` tidak butuh `background`. Cukup `--brand` yang baru.", "`.promo` needs no `background`. A new `--brand` is enough."],
      ["Variabel diwariskan, jadi tombol di dalam `.promo` ikut nilai barunya.", "Variables are inherited, so the button inside `.promo` takes the new value."],
    ],
    '<style>\n  :root {\n\n  }\n  h1 { color: seagreen; }\n  .button { background: seagreen; }\n</style>\n\n<h1>Rani</h1>\n<p><span class="button">Menu</span></p>\n<p class="promo"><span class="button">Promo</span></p>\n',
    '<style>\n  :root {\n    --brand: seagreen;\n  }\n  h1 { color: var(--brand); }\n  .button { background: var(--brand); }\n  .promo { --brand: firebrick; }\n</style>\n\n<h1>Rani</h1>\n<p><span class="button">Menu</span></p>\n<p class="promo"><span class="button">Promo</span></p>\n',
    [
      [["`--brand` tersimpan di `:root`", "`--brand` is stored in `:root`"], { selector: ":root", style: { "--brand": "seagreen" } }],
      [["Judulnya `seagreen`", "The title is `seagreen`"], { selector: "h1", style: { color: "rgb(46, 139, 87)" } }],
      [["Tombol biasa `seagreen`", "The normal button is `seagreen`"], { selector: "p:not(.promo) .button", style: { "background-color": "rgb(46, 139, 87)" } }],
      [["Tombol promo ikut `--brand` yang baru", "The offer button takes the new `--brand`"], { selector: ".promo .button", style: { "--brand": "firebrick", "background-color": "rgb(178, 34, 34)" } }],
    ],
  ),

  ask(
    "css-modern-05",
    ["Spasi setelah `&`", "The space after `&`"],
    ["Di dalam blok `.card { }`, kamu mau mengubah kartu yang **juga** punya class `promo`. Mana yang tepat?", "Inside a `.card { }` block you want to change the card that **also** has the class `promo`. Which is right?"],
    ["`&` berarti `.card`. Tulis lengkapnya di kepalamu.", "`&` means `.card`. Write it out in your head."],
    [
      [["`&.promo { }`", "`&.promo { }`"], ["Sama dengan `.card.promo`: satu elemen, dua class.", "It equals `.card.promo`: one element, two classes."]],
      [["`& .promo { }`", "`& .promo { }`"], ["Itu `.card .promo`: promo **di dalam** kartu.", "That is `.card .promo`: a promo **inside** the card."]],
      [["`> .promo { }`", "`> .promo { }`"], ["Itu anak langsung kartu.", "That is a direct child of the card."]],
      [["`&:promo { }`", "`&:promo { }`"], ["Titik dua untuk keadaan seperti `:hover`.", "A colon is for states such as `:hover`."]],
    ],
  ),
  gap(
    "css-modern-06",
    [
      ["Pilih induknya", "Choose the parent"],
      ["Isi: kartu yang **punya** gambar di dalamnya, tanda untuk \"selektor di luar\", lalu aturan yang memeriksa dukungan browser.", "Fill in: cards that **have** an image inside, the sign for \"the selector outside\", then the rule that checks browser support."],
      ["Punya: has. Tandanya dibaca \"dan\". Mendukung: supports.", "The words are has and supports. The sign is read as \"and\"."],
      ["`@supports` hanya menjalankan isinya kalau browsernya mengerti fitur itu.", "`@supports` only applies its content if the browser knows the feature."],
    ],
    ".card:[[0]](img) { padding: 0; }\n\n.button {\n  [[1]]:hover { background: darkred; }\n}\n\n@[[2]] (display: grid) { }",
    [["has"], ["&"], ["supports"]],
  ),
  build(
    "css-modern-07",
    [
      ["Tandai pilihan", "Mark the choice"],
      ["Dengan `:has()`, beri `.field` yang berisi kotak **tercentang** garis kiri `4px solid seagreen`. Kolom lain tidak berubah, dan HTML-nya tidak disentuh.", "Use `:has()` to give the `.field` with a **ticked** box a `4px solid seagreen` left border. The other field does not change, and neither does the HTML."],
      ["Pilih `.field`, lalu isi `:has()` dengan `input:checked`.", "Select `.field`, then put `input:checked` inside `:has()`."],
      ["Gaya induk sekarang mengikuti isinya, tanpa JavaScript.", "The parent's style now follows its content, without JavaScript."],
    ],
    '<style>\n  .field { padding: 8px; }\n\n</style>\n\n<div class="field" id="a"><label><input type="checkbox" checked /> Promo</label></div>\n<div class="field" id="b"><label><input type="checkbox" /> Info</label></div>\n',
    '<style>\n  .field { padding: 8px; }\n  .field:has(input:checked) { border-left: 4px solid seagreen; }\n</style>\n\n<div class="field" id="a"><label><input type="checkbox" checked /> Promo</label></div>\n<div class="field" id="b"><label><input type="checkbox" /> Info</label></div>\n',
    [
      [["Yang tercentang punya garis kiri 4 piksel", "The ticked one has a 4-pixel left border"], { selector: "#a", style: { "border-left-width": "4px", "border-left-style": "solid" } }],
      [["Garisnya `seagreen`", "Its border is `seagreen`"], { selector: "#a", style: { "border-left-color": "rgb(46, 139, 87)" } }],
      [["Yang lain tanpa garis", "The other has no border"], { selector: "#b", style: { "border-left-width": "0px" } }],
      [["HTML-nya tidak berubah", "The HTML did not change"], { selector: ".field:not([style])", count: 2 }],
    ],
  ),

  ask(
    "css-listtabel-05",
    ["Harga yang mudah dibandingkan", "Prices that are easy to compare"],
    ["Kolom harga berisi 4.000, 50.000, dan 111.000. Perataan mana yang paling mudah dibandingkan?", "A price column holds 4,000, 50,000 and 111,000. Which alignment is easiest to compare?"],
    ["Ribuan harus bertemu ribuan.", "Thousands should line up with thousands."],
    [
      [["Rata kanan", "Right-aligned"], ["Angka terakhirnya sejajar, jadi angka yang lebih panjang langsung terlihat.", "The last digits line up, so longer numbers stand out."]],
      [["Rata kiri", "Left-aligned"], ["Angka 4 sejajar dengan 5 dan 1, padahal nilainya berbeda jauh.", "The 4 lines up with 5 and 1 though their values are far apart."]],
      [["Rata tengah", "Centred"], ["Tidak ada angka yang sejajar.", "No digits line up."]],
      [["`justify`", "`justify`"], ["Itu untuk paragraf.", "That is for paragraphs."]],
    ],
  ),
  gap(
    "css-listtabel-06",
    [
      ["Tabel rapi, daftar polos", "Tidy tables, plain lists"],
      ["Isi: nilai yang menyatukan garis tabel, baris genap, lalu properti yang menghilangkan titik daftar.", "Fill in: the value that joins the table's lines, the even rows, then the property that removes a list's bullets."],
      ["Lawan dari separate. Genap: even.", "The opposite of separate. Then the English word for 2, 4, 6."],
      ["Tanpa `collapse`, setiap sel punya garisnya sendiri dan terlihat dobel.", "Without `collapse`, each cell has its own line and they look double."],
    ],
    "table { border-collapse: [[0]]; }\ntbody tr:nth-child([[1]]) { background: #fafaf9; }\nnav ul { [[2]]: none; }",
    [["collapse"], ["even", "2n"], ["list-style", "list-style-type"]],
  ),
  build(
    "css-listtabel-07",
    [
      ["Daftar harga", "The price list"],
      ["Satukan garis tabelnya, beri semua `th` dan `td` `padding` 10 piksel dan garis bawah `1px solid gray`, lalu ratakan `.price` ke kanan.", "Join the table's lines, give every `th` and `td` 10 pixels of `padding` and a `1px solid gray` bottom border, then right-align `.price`."],
      ["Tiga aturan: `table`, `th, td`, dan `.price`.", "Three rules: `table`, `th, td` and `.price`."],
      ["Sel tidak punya `margin`, jadi jaraknya selalu dari `padding`.", "Cells have no `margin`, so their space always comes from `padding`."],
    ],
    '<style>\n\n</style>\n\n<table>\n  <tr><th>Menu</th><th class="price">Rp</th></tr>\n  <tr><td>Donat</td><td class="price">4</td></tr>\n  <tr><td>Nastar</td><td class="price">50</td></tr>\n</table>\n',
    '<style>\n  table { border-collapse: collapse; }\n  th, td { padding: 10px; border-bottom: 1px solid gray; }\n  .price { text-align: right; }\n</style>\n\n<table>\n  <tr><th>Menu</th><th class="price">Rp</th></tr>\n  <tr><td>Donat</td><td class="price">4</td></tr>\n  <tr><td>Nastar</td><td class="price">50</td></tr>\n</table>\n',
    [
      [["Garis tabelnya menyatu", "The table's lines are joined"], { selector: "table", style: { "border-collapse": "collapse" } }],
      [["`th` punya `padding` dan garis bawah", "The `th` have `padding` and a bottom border"], { selector: "th", style: { "padding-top": "10px", "border-bottom-width": "1px", "border-bottom-style": "solid" } }],
      [["`td` juga", "So do the `td`"], { selector: "td", style: { "padding-left": "10px", "border-bottom-width": "1px", "border-bottom-color": "rgb(128, 128, 128)" } }],
      [["Harga rata kanan", "Prices are right-aligned"], { selector: "td.price", style: { "text-align": "right" } }],
    ],
  ),

  ask(
    "css-form-05",
    ["Merah sejak awal", "Red from the start"],
    ["Semua kolom wajib di formmu langsung merah saat halaman dibuka. Selektor mana yang memperbaikinya?", "Every required field in your form is red as soon as the page opens. Which selector fixes that?"],
    ["Tunggu sampai orang mengisi dan pindah.", "Wait until someone fills it in and moves on."],
    [
      [["`:user-invalid`", "`:user-invalid`"], ["Berlaku setelah pengguna menyentuh kolomnya.", "It applies only after the user has touched the field."]],
      [["`:invalid`", "`:invalid`"], ["Itu penyebabnya: kolom wajib yang kosong langsung dianggap salah.", "That is the cause: an empty required field counts as wrong at once."]],
      [["`:hover`", "`:hover`"], ["Kolomnya menjadi merah setiap kali disentuh mouse.", "Fields would turn red whenever the mouse is over them."]],
      [["`[required]`", "`[required]`"], ["Itu memilih semua kolom wajib, salah atau tidak.", "That selects all required fields, wrong or not."]],
    ],
  ),
  gap(
    "css-form-06",
    [
      ["Kolom yang nyaman", "Comfortable fields"],
      ["Isi: kolom ikut huruf halaman, tanda untuk pengguna keyboard, dan garis yang tidak menggeser kotaknya.", "Fill in: fields follow the page's font, the state for keyboard users, and a line that does not move the box."],
      ["Kata \"mewarisi\", keadaan fokus yang terlihat, lalu garis di luar `border`.", "The word from the inheritance lesson, the visible focus state, then the line outside the `border`."],
      ["`outline` tidak memakai tempat, jadi tata letaknya tidak bergerak.", "An `outline` takes no space, so the layout does not move."],
    ],
    "input { font: [[0]]; }\n\ninput:[[1]] {\n  [[2]]: 3px solid royalblue;\n}",
    [["inherit"], ["focus-visible"], ["outline"]],
  ),
  build(
    "css-form-07",
    [
      ["Form untuk jari", "A form for fingers"],
      ["Buat label di atas kolomnya (`display: block`). Kolomnya: ikut huruf halaman, `padding` 12 piksel, dan tepat selebar formnya (300 piksel) **termasuk** `padding`. Warna kotak centangnya `firebrick`.", "Put labels above their field (`display: block`). The field follows the page's font, has 12 pixels of `padding` and is exactly as wide as the form (300 pixels) **including** its `padding`. The checkbox is `firebrick`."],
      ["`width: 100%` butuh `box-sizing: border-box`. Kotak centang memakai `accent-color`.", "`width: 100%` needs `box-sizing: border-box`. Checkboxes use `accent-color`."],
      ["Huruf 18 piksel dan `padding` 12 membuat kolomnya mudah ditekan di HP.", "18-pixel text and 12 pixels of `padding` make the field easy to press on a phone."],
    ],
    '<style>\n  form { width: 300px; font-size: 18px; }\n</style>\n\n<form>\n  <label for="email">Email</label>\n  <input id="email" class="text" type="email" />\n  <input id="ok" type="checkbox" aria-label="OK" />\n</form>\n',
    '<style>\n  form { width: 300px; font-size: 18px; }\n  label { display: block; }\n  .text { font: inherit; padding: 12px; width: 100%; box-sizing: border-box; }\n  #ok { accent-color: firebrick; }\n</style>\n\n<form>\n  <label for="email">Email</label>\n  <input id="email" class="text" type="email" />\n  <input id="ok" type="checkbox" aria-label="OK" />\n</form>\n',
    [
      [["Label ada di atas kolom", "The label is above the field"], { selector: "label", style: { display: "block" } }],
      [["Huruf kolomnya 18 piksel", "The field's text is 18 pixels"], { selector: ".text", style: { "font-size": "18px" } }],
      [["Lebarnya 300 piksel termasuk `padding`", "It is 300 pixels wide including `padding`"], { selector: ".text", style: { width: "300px", "box-sizing": "border-box", "padding-left": "12px" } }],
      [["Kotak centangnya `firebrick`", "The checkbox is `firebrick`"], { selector: "#ok", style: { "accent-color": "rgb(178, 34, 34)" } }],
    ],
  ),

  order(
    "css-portofolio-05",
    [
      ["Urutan mengerjakan gaya", "The order of styling a page"],
      ["Susun langkah memberi gaya pada halaman portofolio.", "Put the steps for styling a portfolio page in order."],
      ["Mulai dari yang berlaku untuk semua elemen, akhiri dengan pemeriksaan sebelum online.", "Start with what applies to everything, end with the checks before going online."],
      ["Kalau dasarnya sudah benar, bagian berikutnya butuh lebih sedikit CSS.", "With the basics right, every later part needs less CSS."],
    ],
    ["Tulis variabel dan aturan dasar di `body`", "Atur tata letak header dan daftar proyek", "Tambahkan fokus, gerakan, dan mode gelap", "Periksa 320 piksel, keyboard, dan kontras", "Unggah ke GitHub Pages"],
    ["Write the variables and the basic rules on `body`", "Lay out the header and project list", "Add focus, movement and dark mode", "Check 320 pixels, the keyboard and contrast", "Upload to GitHub Pages"],
  ),
  ask(
    "css-portofolio-06",
    ["Online tanpa gaya", "Online without styles"],
    ["Portofoliomu rapi di laptop. Setelah diunggah, halamannya polos. Tab Network menulis `Style.css 404`. Apa sebabnya?", "Your portfolio looks right on your laptop. Once uploaded it is plain. The Network tab says `Style.css 404`. What is the cause?"],
    ["Bandingkan huruf besar di `<link>` dengan nama filenya.", "Compare the capitals in the `<link>` with the file's name."],
    [
      [["Filenya bernama `style.css`, huruf kecil", "The file is called `style.css`, in lower case"], ["Server membedakan huruf besar dan kecil, laptopmu sering tidak.", "Servers tell capitals apart, your laptop often does not."]],
      [["GitHub Pages tidak mendukung CSS", "GitHub Pages does not support CSS"], ["GitHub Pages mengirim file apa adanya, termasuk CSS.", "GitHub Pages sends files as they are, CSS included."]],
      [["CSS harus di dalam `<body>`", "The CSS must be in `<body>`"], ["`<link>` memang ditulis di `<head>`.", "The `<link>` belongs in `<head>`."]],
      [["Browsernya terlalu lama", "The browser is too old"], ["404 berarti filenya tidak ditemukan.", "404 means the file was not found."]],
    ],
  ),
  gap(
    "css-portofolio-07",
    [
      ["Aturan dasar halaman", "The page's basic rules"],
      ["Lengkapi: isi halaman paling lebar `64rem` dan berjarak dari tepi, ditaruh di tengah, dengan judul yang menyesuaikan layar.", "Complete it: content at most `64rem` wide and away from the edges, centred, with a title that adapts to the screen."],
      ["Pilih yang lebih kecil dari dua lebar. Judulnya dijepit di antara dua ukuran.", "Take the smaller of two widths. The title is held between two sizes."],
      ["`min(100% - 2rem, 64rem)` menyisakan 1rem di setiap sisi di HP.", "`min(100% - 2rem, 64rem)` leaves 1rem on each side on a phone."],
    ],
    "main {\n  width: [[0]](100% - 2rem, 64rem);\n  margin: 0 [[1]];\n}\n\nh1 {\n  font-size: [[2]](2rem, 8vw, 4rem);\n}",
    [["min"], ["auto"], ["clamp"]],
  ),
  build(
    "css-portofolio-08",
    [
      ["Kartu proyek pertamamu", "Your first project cards"],
      ["Selesaikan daftar proyeknya. `.list`: grid **dua kolom** sama lebar, jarak 20 piksel. `.card`: `padding` 16 piksel, sudut 12 piksel, latar `var(--surface)`. Isi `--surface` dengan `white` di `:root`.", "Finish the project list. `.list`: a grid of **two equal columns** with a 20-pixel gap. `.card`: 16 pixels of `padding`, 12-pixel corners and a `var(--surface)` background. Set `--surface` to `white` in `:root`."],
      ["Kerjakan satu per satu, dan cek setelah setiap aturan.", "Do them one at a time and check after each rule."],
      ["Ini gabungan dari modul variabel, kotak, dan grid.", "This combines the modules on variables, boxes and grid."],
    ],
    '<style>\n  :root {\n\n  }\n\n  .list {\n    width: 620px;\n  }\n\n  .card {\n\n  }\n</style>\n\n<div class="list">\n  <article class="card"><h3>Toko Rani</h3></article>\n  <article class="card"><h3>Portofolio</h3></article>\n</div>\n',
    '<style>\n  :root {\n    --surface: white;\n  }\n\n  .list {\n    width: 620px;\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 20px;\n  }\n\n  .card {\n    padding: 16px;\n    border-radius: 12px;\n    background: var(--surface);\n  }\n</style>\n\n<div class="list">\n  <article class="card"><h3>Toko Rani</h3></article>\n  <article class="card"><h3>Portofolio</h3></article>\n</div>\n',
    [
      [["Dua kolom, masing-masing 300 piksel", "Two columns of 300 pixels each"], { selector: ".list", style: { "grid-template-columns": "300px 300px" } }],
      [["Jaraknya 20 piksel", "The gap is 20 pixels"], { selector: ".list", style: { "column-gap": "20px", "row-gap": "20px" } }],
      [["Kartunya punya `padding` dan sudut bulat", "The cards have `padding` and round corners"], { selector: ".card", style: { "padding-top": "16px", "border-top-left-radius": "12px" } }],
      [["`--surface` tersimpan di `:root`", "`--surface` is stored in `:root`"], { selector: ":root", style: { "--surface": "white" } }],
      [["Latar kartunya putih", "The cards are white"], { selector: ".card", style: { "background-color": "rgb(255, 255, 255)" } }],
    ],
  ),
];
