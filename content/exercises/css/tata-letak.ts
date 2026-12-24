import { ask, build, gap, order } from "@/lib/exercise-pack";

/** Modules 8 to 11: display, position, flexbox, grid and responsive pages. */
export const tataLetak = [
  ask(
    "css-display-05",
    ["Hilang, tapi masih bisa diklik", "Gone, but still clickable"],
    ["Rani menyembunyikan tombol dengan `opacity: 0`. Pembeli yang memakai `Tab` tetap sampai ke tombol itu. Apa gantinya?", "Rani hides a button with `opacity: 0`. Customers who use `Tab` still land on it. What should Rani use?"],
    ["Pilih yang menghapus elemen dari halaman, bukan dari penglihatan saja.", "Choose the one that removes it from the page, not just from sight."],
    [
      [["`display: none`", "`display: none`"], ["Tombolnya hilang dari tampilan, dari `Tab`, dan dari pembaca layar.", "The button is gone from view, from `Tab` and from screen readers."]],
      [["`color: transparent`", "`color: transparent`"], ["Hanya tulisannya yang hilang.", "Only its text disappears."]],
      [["`opacity: 0.01`", "`opacity: 0.01`"], ["Masalahnya tetap sama.", "The problem stays the same."]],
      [["`font-size: 0`", "`font-size: 0`"], ["Tombolnya masih ada dan masih bisa dipilih.", "The button is still there and can still be reached."]],
    ],
  ),
  gap(
    "css-display-06",
    [
      ["Link menjadi tombol", "A link becomes a button"],
      ["Isi nilai yang membuat link tetap mengalir di baris tapi punya ukuran sendiri, lalu properti yang menghilangkan garis bawahnya.", "Fill in the value that keeps the link in the line but gives it its own size, then the property that removes its underline."],
      ["Gabungan dari inline dan block.", "It combines inline and block."],
      ["Dengan `inline-block`, `padding` atas-bawah tidak menabrak baris lain.", "With `inline-block`, vertical `padding` no longer runs into other lines."],
    ],
    ".button {\n  display: [[0]];\n  padding: 12px 20px;\n  [[1]]: none;\n}",
    [["inline-block"], ["text-decoration"]],
  ),
  build(
    "css-display-07",
    [
      ["Tombol yang mudah ditekan", "A button that is easy to press"],
      ["Jadikan `.button` tombol: `inline-block`, `padding` `12px 20px`, latar `firebrick`, tulisan `white`. Sembunyikan `.sold` sepenuhnya.", "Turn `.button` into a button: `inline-block`, `padding` of `12px 20px`, `firebrick` background, `white` text. Hide `.sold` completely."],
      ["Keduanya memakai `display`, dengan nilai yang berbeda.", "Both use `display`, with different values."],
      ["`display: none` juga menghapus tempatnya, jadi tidak ada celah.", "`display: none` removes its space too, so there is no gap."],
    ],
    '<style>\n\n</style>\n\n<a class="button" href="#menu">Menu</a>\n<p class="sold">Nastar</p>\n',
    '<style>\n  .button {\n    display: inline-block;\n    padding: 12px 20px;\n    background: firebrick;\n    color: white;\n  }\n  .sold { display: none; }\n</style>\n\n<a class="button" href="#menu">Menu</a>\n<p class="sold">Nastar</p>\n',
    [
      [["Link-nya `inline-block`", "The link is `inline-block`"], { selector: ".button", style: { display: "inline-block" } }],
      [["`padding`-nya `12px 20px`", "Its `padding` is `12px 20px`"], { selector: ".button", style: { "padding-top": "12px", "padding-left": "20px" } }],
      [["Putih di atas `firebrick`", "White on `firebrick`"], { selector: ".button", style: { color: "rgb(255, 255, 255)", "background-color": "rgb(178, 34, 34)" } }],
      [["`.sold` hilang sepenuhnya", "`.sold` is completely gone"], { selector: ".sold", style: { display: "none" } }],
    ],
  ),

  ask(
    "css-position-05",
    ["Label terbang ke sudut halaman", "The label flew to the page corner"],
    ["`.label` di dalam kartu punya `position: absolute; top: 8px; right: 8px;`, tapi muncul di sudut **halaman**. Apa yang kurang?", "The `.label` inside a card has `position: absolute; top: 8px; right: 8px;` but appears in the corner of the **page**. What is missing?"],
    ["`absolute` mencari induk terdekat yang punya `position`.", "`absolute` looks for the nearest parent with a `position`."],
    [
      [["`position: relative` di kartunya", "`position: relative` on the card"], ["Sekarang letaknya dihitung dari kartu.", "Now its place is counted from the card."]],
      [["`position: fixed` di labelnya", "`position: fixed` on the label"], ["Itu menempel ke layar, makin jauh dari kartu.", "That sticks to the screen, even further from the card."]],
      [["`z-index: 9999` di labelnya", "`z-index: 9999` on the label"], ["Itu hanya mengatur tumpukan, bukan letak.", "That only sets stacking, not place."]],
      [["`margin: 0 auto` di kartunya", "`margin: 0 auto` on the card"], ["Itu menaruh kartu di tengah.", "That centres the card."]],
    ],
  ),
  gap(
    "css-position-06",
    [
      ["Menu yang ikut", "A menu that comes along"],
      ["Header mengalir seperti biasa, lalu **menempel** di atas saat halaman digulir, dan ada di atas isi lain. Isi tiga bagiannya.", "The header flows as usual, then **sticks** to the top while scrolling and stays above other content. Fill in the three parts."],
      ["Kata pertamanya berarti \"lengket\". Yang terakhir mengatur tumpukan.", "The first word means glued. The last one sets the stacking."],
      ["`sticky` tidak bekerja tanpa `top`.", "`sticky` does not work without `top`."],
    ],
    "header {\n  position: [[0]];\n  [[1]]: 0;\n  [[2]]: 1;\n  background: white;\n}",
    [["sticky"], ["top"], ["z-index"]],
  ),
  build(
    "css-position-07",
    [
      ["Label di sudut kartu", "A label in the card's corner"],
      ["Tempelkan `.label` di sudut **kanan atas** kartu, 10 piksel dari atas dan 10 piksel dari kanan. Hitungannya harus dari kartu, bukan halaman.", "Pin `.label` to the **top right** corner of the card, 10 pixels from the top and 10 from the right. It must count from the card, not the page."],
      ["Butuh dua aturan: satu untuk kartu, satu untuk label.", "You need two rules: one for the card, one for the label."],
      ["Induk `relative`, anak `absolute`.", "`relative` parent, `absolute` child."],
    ],
    '<style>\n  .card { width: 300px; height: 120px; background: #fef3c7; }\n  .label { width: 60px; height: 20px; background: gold; }\n</style>\n\n<div class="card">\n  <span class="label">Promo</span>\n  <p>Nastar</p>\n</div>\n',
    '<style>\n  .card { width: 300px; height: 120px; background: #fef3c7; position: relative; }\n  .label { width: 60px; height: 20px; background: gold; position: absolute; top: 10px; right: 10px; }\n</style>\n\n<div class="card">\n  <span class="label">Promo</span>\n  <p>Nastar</p>\n</div>\n',
    [
      [["Kartunya `relative`", "The card is `relative`"], { selector: ".card", style: { position: "relative" } }],
      [["Labelnya `absolute`", "The label is `absolute`"], { selector: ".label", style: { position: "absolute" } }],
      [["10 piksel dari atas dan kanan", "10 pixels from the top and right"], { selector: ".label", style: { top: "10px", right: "10px" } }],
      [["Dihitung dari kartu: 230 piksel dari kiri", "Counted from the card: 230 pixels from the left"], { selector: ".label", style: { left: "230px" } }],
    ],
  ),

  ask(
    "css-flex-05",
    ["Di mana `display: flex`?", "Where does `display: flex` go?"],
    ["HTML-nya `<nav><ul><li>Menu</li><li>Lokasi</li></ul></nav>`. Kamu mau kedua `<li>` berjajar. Di mana `display: flex` dipasang?", "The HTML is `<nav><ul><li>Menu</li><li>Location</li></ul></nav>`. You want both `<li>` side by side. Where does `display: flex` go?"],
    ["Flexbox menjajarkan anak **langsung**.", "Flexbox lines up **direct** children."],
    [
      [["Di `<ul>`", "On the `<ul>`"], ["`<ul>` adalah induk langsung kedua `<li>`.", "The `<ul>` is the direct parent of both `<li>`."]],
      [["Di `<nav>`", "On the `<nav>`"], ["Anak langsungnya hanya satu: `<ul>`.", "It has only one direct child: the `<ul>`."]],
      [["Di setiap `<li>`", "On each `<li>`"], ["Itu mengatur isi di dalam setiap `<li>`.", "That arranges what is inside each `<li>`."]],
      [["Di `<body>`", "On the `<body>`"], ["Itu menjajarkan bagian-bagian halaman.", "That lines up the parts of the page."]],
    ],
  ),
  gap(
    "css-flex-06",
    [
      ["Nama di kiri, menu di kanan", "Name left, menu right"],
      ["Lengkapi header: jajarkan isinya, dorong ke kedua ujung, dan beri jarak minimal 16 piksel di antaranya.", "Complete the header: line up its content, push it to both ends and keep at least 16 pixels in between."],
      ["Ujung ke ujung: ruangnya ada di antara (between).", "End to end means the space goes between."],
      ["`gap` tetap menjaga jarak saat ruang sisanya habis.", "`gap` keeps them apart even when no space is left."],
    ],
    "header {\n  display: [[0]];\n  justify-content: [[1]];\n  [[2]]: 16px;\n}",
    [["flex"], ["space-between"], ["gap", "column-gap"]],
  ),
  build(
    "css-flex-07",
    [
      ["Rapikan header toko", "Tidy the shop's header"],
      ["Jajarkan `<strong>` dan `<ul>` di `<header>` dengan `space-between`, lalu jajarkan kedua `<li>` dengan jarak 20 piksel.", "Line up the `<strong>` and the `<ul>` in `<header>` with `space-between`, then line up both `<li>` with 20 pixels in between."],
      ["Butuh dua flexbox: satu di `header`, satu di `ul`.", "You need two flexboxes: one on `header`, one on `ul`."],
      ["Flexbox tidak turun ke cucu, jadi `ul` butuh aturannya sendiri.", "Flexbox does not reach grandchildren, so the `ul` needs its own rule."],
    ],
    "<style>\n  ul { list-style: none; margin: 0; padding: 0; }\n</style>\n\n<header>\n  <strong>Rani</strong>\n  <ul>\n    <li>Menu</li>\n    <li>Info</li>\n  </ul>\n</header>\n",
    "<style>\n  ul { list-style: none; margin: 0; padding: 0; }\n  header { display: flex; justify-content: space-between; }\n  ul { display: flex; gap: 20px; }\n</style>\n\n<header>\n  <strong>Rani</strong>\n  <ul>\n    <li>Menu</li>\n    <li>Info</li>\n  </ul>\n</header>\n",
    [
      [["Header memakai flexbox", "The header uses flexbox"], { selector: "header", style: { display: "flex" } }],
      [["Isinya di kedua ujung", "Its content is at both ends"], { selector: "header", style: { "justify-content": "space-between" } }],
      [["Daftarnya memakai flexbox", "The list uses flexbox"], { selector: "ul", style: { display: "flex" } }],
      [["Jaraknya 20 piksel", "The gap is 20 pixels"], { selector: "ul", style: { "column-gap": "20px" } }],
    ],
  ),

  ask(
    "css-flexalign-05",
    ["Arahnya bertukar", "The directions swap"],
    ["Sebuah flexbox memakai `flex-direction: column`. Properti mana yang sekarang meratakan isinya **kiri-kanan**?", "A flexbox uses `flex-direction: column`. Which property now aligns its items **left to right**?"],
    ["`justify-content` selalu searah baris atau kolomnya.", "`justify-content` always follows the direction of the items."],
    [
      [["`align-items`", "`align-items`"], ["Ia selalu melintang, dan kolom dilintangi dari kiri ke kanan.", "It always works across, and across a column is left to right."]],
      [["`justify-content`", "`justify-content`"], ["Di kolom, itu mengatur atas-bawah.", "In a column it works up and down."]],
      [["`gap`", "`gap`"], ["Itu jarak antarisi.", "That is the space between items."]],
      [["`flex-wrap`", "`flex-wrap`"], ["Itu mengizinkan isi pindah baris.", "That lets items wrap."]],
    ],
  ),
  gap(
    "css-flexalign-06",
    [
      ["Tepat di tengah", "Exactly in the middle"],
      ["Taruh isi `.hero` tepat di tengah, kiri-kanan **dan** atas-bawah. Lalu izinkan isi `.tags` turun ke baris berikutnya.", "Put the content of `.hero` exactly in the middle, left to right **and** up and down. Then let the items of `.tags` move to the next line."],
      ["Dua properti dengan nilai `center`, lalu satu kata yang berarti \"membungkus\".", "Two properties with the value `center`, then the word for going around."],
      ["Tanpa `min-height`, tidak ada ruang untuk menggeser atas-bawah.", "Without `min-height` there is no room to move up and down."],
    ],
    ".hero {\n  display: flex;\n  [[0]]: center;\n  [[1]]: center;\n  min-height: 300px;\n}\n\n.tags {\n  display: flex;\n  flex-wrap: [[2]];\n}",
    [["justify-content", "align-items"], ["align-items", "justify-content"], ["wrap"]],
  ),
  build(
    "css-flexalign-07",
    [
      ["Biarkan turun", "Let them wrap"],
      ["Keempat label terjepit di satu baris. Izinkan mereka pindah baris, beri jarak 10 piksel, dan luruskan di tengah secara melintang. Lebar label harus kembali 100 piksel.", "The four labels are squeezed onto one line. Let them wrap, add a gap of 10 pixels and centre them across the line. Each label must be 100 pixels wide again."],
      ["Semua perubahan ada di induknya, `.tags`.", "All changes belong on the parent, `.tags`."],
      ["Tanpa `wrap`, flexbox menyempitkan isinya supaya muat.", "Without `wrap`, flexbox shrinks its items to fit."],
    ],
    '<style>\n  .tags { display: flex; width: 230px; }\n  .tags span { width: 100px; background: gold; }\n</style>\n\n<div class="tags">\n  <span>Donat</span>\n  <span>Bolu</span>\n  <span>Nastar</span>\n  <span>Pai</span>\n</div>\n',
    '<style>\n  .tags { display: flex; width: 230px; flex-wrap: wrap; gap: 10px; align-items: center; }\n  .tags span { width: 100px; background: gold; }\n</style>\n\n<div class="tags">\n  <span>Donat</span>\n  <span>Bolu</span>\n  <span>Nastar</span>\n  <span>Pai</span>\n</div>\n',
    [
      [["Isinya boleh pindah baris", "Items may wrap"], { selector: ".tags", style: { "flex-wrap": "wrap" } }],
      [["Setiap label 100 piksel", "Each label is 100 pixels"], { selector: ".tags span", style: { width: "100px" } }],
      [["Jaraknya 10 piksel", "The gap is 10 pixels"], { selector: ".tags", style: { "column-gap": "10px", "row-gap": "10px" } }],
      [["Lurus di tengah", "They are centred across the line"], { selector: ".tags", style: { "align-items": "center" } }],
    ],
  ),

  ask(
    "css-flexitem-05",
    ["Kolom pencarian yang melebar", "A search field that grows"],
    ["Di baris berisi kolom pencarian dan tombol, kolomnya harus mengambil semua sisa ruang. Aturan mana yang tepat?", "In a row with a search field and a button, the field must take all the leftover space. Which rule is right?"],
    ["Hanya satu isi yang boleh melebar.", "Only one item may grow."],
    [
      [["`input { flex: 1; }`", "`input { flex: 1; }`"], ["Hanya kolomnya yang melebar. Tombol tetap sebesar isinya.", "Only the field grows. The button stays as big as its text."]],
      [["`button { flex: 1; }`", "`button { flex: 1; }`"], ["Yang melebar jadi tombolnya.", "Then the button grows instead."]],
      [["`form { flex: 1; }`", "`form { flex: 1; }`"], ["Itu untuk form di dalam flexbox lain.", "That is for a form inside another flexbox."]],
      [["`input, button { flex: 1; }`", "`input, button { flex: 1; }`"], ["Keduanya menjadi sama lebar.", "Both become equally wide."]],
    ],
  ),
  gap(
    "css-flexitem-06",
    [
      ["Tombol di dasar kartu", "Buttons at the bottom"],
      ["Isi: kartu disusun ke bawah, tombolnya terdorong ke dasar, dan ikon tidak boleh menyempit.", "Fill in: the card stacks downwards, its button is pushed to the bottom, and the icon must not shrink."],
      ["`margin` yang otomatis mengambil semua sisa ruang. Angka nol berarti tidak boleh.", "An automatic `margin` takes all the leftover space. Zero means not allowed."],
      ["Dengan begini tombol semua kartu sejajar, walaupun teksnya berbeda panjang.", "Now the buttons of all cards line up, however long their text is."],
    ],
    ".card {\n  display: flex;\n  flex-direction: [[0]];\n}\n\n.card button { margin-top: [[1]]; }\n.icon { flex-shrink: [[2]]; }",
    [["column"], ["auto"], ["0"]],
  ),
  build(
    "css-flexitem-07",
    [
      ["Bagi sisa ruangnya", "Share the leftover space"],
      ["Baris ini 400 piksel. `.icon` harus tetap 60 piksel dan tidak menyempit, `.name` mengambil semua sisanya, dan jaraknya 10 piksel. Jadi `.name` menjadi 330 piksel.", "This row is 400 pixels wide. `.icon` must stay at 60 pixels and not shrink, `.name` takes all the rest, and the gap is 10 pixels. So `.name` becomes 330 pixels."],
      ["`flex: 1` untuk yang melebar, `flex-shrink: 0` untuk yang tidak boleh menyempit.", "`flex: 1` for the one that grows, `flex-shrink: 0` for the one that must not shrink."],
      ["400 - 60 - 10 = 330. Browser menghitungnya untukmu.", "400 - 60 - 10 = 330. The browser works it out for you."],
    ],
    '<style>\n  .row { display: flex; width: 400px; }\n  .icon { width: 60px; background: gold; }\n  .name { background: #fef3c7; }\n</style>\n\n<div class="row">\n  <div class="icon">A</div>\n  <div class="name">Nastar</div>\n</div>\n',
    '<style>\n  .row { display: flex; width: 400px; gap: 10px; }\n  .icon { width: 60px; background: gold; flex-shrink: 0; }\n  .name { background: #fef3c7; flex: 1; }\n</style>\n\n<div class="row">\n  <div class="icon">A</div>\n  <div class="name">Nastar</div>\n</div>\n',
    [
      [["`.name` selebar 330 piksel", "`.name` is 330 pixels wide"], { selector: ".name", style: { width: "330px" } }],
      [["`.name` boleh melebar", "`.name` may grow"], { selector: ".name", style: { "flex-grow": "1" } }],
      [["`.icon` tetap 60 piksel", "`.icon` stays at 60 pixels"], { selector: ".icon", style: { width: "60px" } }],
      [["`.icon` tidak boleh menyempit", "`.icon` may not shrink"], { selector: ".icon", style: { "flex-shrink": "0" } }],
    ],
  ),

  ask(
    "css-grid-05",
    ["Flexbox atau grid?", "Flexbox or grid?"],
    ["Dua belas kartu kue harus tersusun dalam baris **dan** kolom yang lurus. Mana yang paling cocok?", "Twelve cake cards must line up in rows **and** columns. What fits best?"],
    ["Satu arah atau dua arah?", "One direction or two?"],
    [
      [["Grid", "Grid"], ["Grid mengatur baris dan kolom sekaligus.", "Grid handles rows and columns at once."]],
      [["Flexbox tanpa `wrap`", "Flexbox without `wrap`"], ["Semuanya terjepit di satu baris.", "Everything is squeezed onto one line."]],
      [["`position: absolute`", "`position: absolute`"], ["Kamu harus menghitung letak setiap kartu sendiri.", "You would work out every card's place yourself."]],
      [["`<table>`", "`<table>`"], ["Tabel untuk data, bukan tata letak.", "Tables are for data, not layout."]],
    ],
  ),
  gap(
    "css-grid-06",
    [
      ["Kolom yang menghitung sendiri", "Columns that count themselves"],
      ["Lengkapi grid yang membuat kolom sebanyak yang muat, masing-masing minimal 200 piksel, lalu membagi sisanya.", "Complete the grid that makes as many columns as fit, each at least 200 pixels, then shares the rest."],
      ["Ulangi, muatkan otomatis, minimal dan maksimal, satu bagian.", "Repeat, fit automatically, minimum and maximum, one share."],
      ["`auto-fit` mengurangi kolom di HP tanpa media query.", "`auto-fit` reduces the columns on phones without a media query."],
    ],
    ".list {\n  display: grid;\n  grid-template-columns: [[0]](auto-fit, [[1]](200px, 1[[2]]));\n}",
    [["repeat"], ["minmax"], ["fr"]],
  ),
  build(
    "css-grid-07",
    [
      ["Tiga kolom sama lebar", "Three equal columns"],
      ["Jadikan `.list` grid tiga kolom sama lebar dengan jarak 15 piksel. Lebarnya 330 piksel, jadi setiap kolom 100 piksel.", "Make `.list` a grid of three equal columns with a gap of 15 pixels. It is 330 pixels wide, so each column is 100 pixels."],
      ["Pakai `fr`, jangan menulis 100 piksel.", "Use `fr`, do not write 100 pixels."],
      ["330 - 2 × 15 = 300, lalu dibagi tiga bagian.", "330 - 2 × 15 = 300, shared into three."],
    ],
    '<style>\n  .list { width: 330px; }\n  .list div { background: gold; }\n</style>\n\n<div class="list">\n  <div>Donat</div>\n  <div>Bolu</div>\n  <div>Nastar</div>\n  <div>Pai</div>\n</div>\n',
    '<style>\n  .list { width: 330px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }\n  .list div { background: gold; }\n</style>\n\n<div class="list">\n  <div>Donat</div>\n  <div>Bolu</div>\n  <div>Nastar</div>\n  <div>Pai</div>\n</div>\n',
    [
      [["`.list` memakai grid", "`.list` uses grid"], { selector: ".list", style: { display: "grid" } }],
      [["Tiga kolom, masing-masing 100 piksel", "Three columns of 100 pixels each"], { selector: ".list", style: { "grid-template-columns": "100px 100px 100px" } }],
      [["Jaraknya 15 piksel", "The gap is 15 pixels"], { selector: ".list", style: { "column-gap": "15px", "row-gap": "15px" } }],
    ],
  ),

  ask(
    "css-gridarea-05",
    ["Area yang ditolak", "A rejected area"],
    ["`grid-template-areas: \"top top\" \"main side\" \"foot\";` diabaikan browser. Kenapa?", "Browsers ignore `grid-template-areas: \"top top\" \"main side\" \"foot\";`. Why?"],
    ["Hitung kata di setiap tanda kutip.", "Count the words in each pair of quotes."],
    [
      [["Baris terakhir hanya punya satu kata", "The last line has only one word"], ["Setiap baris harus punya jumlah kata yang sama: `\"foot foot\"`.", "Each line needs the same number of words: `\"foot foot\"`."]],
      [["`top` tidak boleh ditulis dua kali", "`top` may not appear twice"], ["Boleh. Itu cara melebarkan sebuah area.", "It may. That is how an area gets wider."]],
      [["Namanya harus berbahasa Inggris", "The names must be English"], ["Namanya bebas.", "You choose the names."]],
      [["Harus dipisah koma", "They need commas"], ["Barisnya dipisah spasi atau baris baru.", "The lines are separated by spaces or new lines."]],
    ],
  ),
  order(
    "css-gridarea-06",
    [
      ["Gambar halamannya", "Draw the page"],
      ["Susun aturan grid ini: `display`, lalu lebar kolom, lalu gambar areanya dari atas ke bawah: judul, isi dengan samping, kaki.", "Arrange this grid rule: `display`, then the column widths, then the areas from top to bottom: title, content with sidebar, footer."],
      ["Gambar areanya dibaca seperti halamannya: `top` di atas, `foot` di bawah.", "Read the areas like the page: `top` first, `foot` last."],
      ["Bentuk tulisannya sama dengan bentuk halamannya.", "The shape of the text matches the shape of the page."],
    ],
    [".page {", "  display: grid;", "  grid-template-columns: 2fr 1fr;", "  grid-template-areas:", '    "top top"', '    "main side"', '    "foot foot";', "}"],
  ),
  build(
    "css-gridarea-07",
    [
      ["Isi dan samping", "Content and sidebar"],
      ["Buat `.page` grid dua kolom `2fr 1fr` dengan jarak 10 piksel, lalu lebarkan `.top` ke **dua kolom**. Lebarnya 310 piksel, jadi `.top` menjadi 310 piksel.", "Make `.page` a two-column grid of `2fr 1fr` with a gap of 10 pixels, then stretch `.top` over **both columns**. It is 310 pixels wide, so `.top` becomes 310 pixels."],
      ["Melebar bisa dengan `span 2` atau `1 / -1`.", "Stretch with `span 2` or `1 / -1`."],
      ["`.main` mendapat dua bagian dari 300 piksel, yaitu 200.", "`.main` gets two shares of 300 pixels, which is 200."],
    ],
    '<style>\n  .page { width: 310px; }\n  .page div { background: gold; }\n</style>\n\n<div class="page">\n  <div class="top">Rani</div>\n  <div class="main">Menu</div>\n  <div class="side">Info</div>\n</div>\n',
    '<style>\n  .page { width: 310px; display: grid; grid-template-columns: 2fr 1fr; gap: 10px; }\n  .page div { background: gold; }\n  .top { grid-column: span 2; }\n</style>\n\n<div class="page">\n  <div class="top">Rani</div>\n  <div class="main">Menu</div>\n  <div class="side">Info</div>\n</div>\n',
    [
      [["Kolomnya 200 dan 100 piksel", "The columns are 200 and 100 pixels"], { selector: ".page", style: { "grid-template-columns": "200px 100px" } }],
      [["`.top` selebar 310 piksel", "`.top` is 310 pixels wide"], { selector: ".top", style: { width: "310px" } }],
      [["`.main` selebar 200 piksel", "`.main` is 200 pixels wide"], { selector: ".main", style: { width: "200px" } }],
      [["`.side` selebar 100 piksel", "`.side` is 100 pixels wide"], { selector: ".side", style: { width: "100px" } }],
    ],
  ),

  ask(
    "css-media-05",
    ["Kapan berlaku?", "When does it apply?"],
    ["Aturan di dalam `@media (min-width: 720px)` berlaku di layar mana?", "On which screens do the rules inside `@media (min-width: 720px)` apply?"],
    ["`min` berarti paling sedikit.", "`min` means at least."],
    [
      [["Lebar 720 piksel atau lebih", "720 pixels wide or more"], ["Jadi laptop mendapat aturan tambahan, HP tidak.", "So laptops get extra rules and phones do not."]],
      [["Lebar di bawah 720 piksel", "Below 720 pixels wide"], ["Itu `max-width`.", "That is `max-width`."]],
      [["Tepat 720 piksel saja", "Exactly 720 pixels only"], ["`min-width` adalah batas bawah, bukan angka tepat.", "`min-width` is a lower limit, not an exact number."]],
      [["Semua layar, dengan lebar `main` 720 piksel", "All screens, with `main` at 720 pixels"], ["`@media` memeriksa layar, bukan mengatur lebar.", "`@media` checks the screen, it does not set widths."]],
    ],
  ),
  order(
    "css-media-06",
    [
      ["HP dulu, lalu laptop", "Phones first, then laptops"],
      ["Susun CSS-nya: satu kolom untuk semua layar, lalu dua kolom mulai 720 piksel.", "Arrange the CSS: one column for all screens, then two columns from 720 pixels."],
      ["Aturan dasar ditulis sebelum `@media`, supaya `@media` yang menang.", "The basic rule comes before `@media`, so that `@media` wins."],
      ["Kekuatan selektornya sama, jadi yang ditulis terakhir menang.", "The selectors are equally strong, so the last one written wins."],
    ],
    ["main { display: grid; grid-template-columns: 1fr; }", "@media (min-width: 720px) {", "  main { grid-template-columns: 2fr 1fr; }", "}"],
  ),
  build(
    "css-media-07",
    [
      ["Tambahkan untuk layar lebar", "Add rules for wide screens"],
      ["Halaman ini diperiksa di layar selebar 1024 piksel. Buat dua kolom `1fr 1fr` mulai `600px`, dan **tiga** kolom mulai `1200px`. Di 1024 piksel, hasilnya harus dua kolom.", "This page is checked on a screen 1024 pixels wide. Make two `1fr 1fr` columns from `600px` and **three** columns from `1200px`. At 1024 pixels there must be two."],
      ["Dua `@media (min-width: ...)`, dari yang kecil ke yang besar.", "Two `@media (min-width: ...)` rules, from small to large."],
      ["Di 1024 piksel, syarat pertama terpenuhi dan yang kedua belum.", "At 1024 pixels the first condition is met and the second is not."],
    ],
    '<style>\n  .list { display: grid; gap: 20px; width: 420px; }\n  .list div { background: gold; }\n</style>\n\n<div class="list">\n  <div>Donat</div>\n  <div>Bolu</div>\n  <div>Nastar</div>\n</div>\n',
    '<style>\n  .list { display: grid; gap: 20px; width: 420px; }\n  .list div { background: gold; }\n\n  @media (min-width: 600px) {\n    .list { grid-template-columns: 1fr 1fr; }\n  }\n\n  @media (min-width: 1200px) {\n    .list { grid-template-columns: 1fr 1fr 1fr; }\n  }\n</style>\n\n<div class="list">\n  <div>Donat</div>\n  <div>Bolu</div>\n  <div>Nastar</div>\n</div>\n',
    [
      [["Dua kolom di 1024 piksel", "Two columns at 1024 pixels"], { selector: ".list", style: { "grid-template-columns": "200px 200px" } }],
      [["Jaraknya tetap 20 piksel", "The gap is still 20 pixels"], { selector: ".list", style: { "column-gap": "20px" } }],
      [["Masih ada tiga kartu", "There are still three cards"], { selector: ".list > div", count: 3 }],
    ],
  ),

  ask(
    "css-resp-05",
    ["Halaman bisa digeser ke samping", "The page scrolls sideways"],
    ["Di HP, halamanmu bisa digeser ke samping. Penyebabnya sebuah kotak dengan `width: 600px`. Perbaikan terbaik?", "On a phone your page scrolls sideways. The cause is a box with `width: 600px`. What is the best fix?"],
    ["Kotaknya boleh menyempit, tapi tidak boleh lebih lebar.", "The box may shrink but not grow wider."],
    [
      [["`max-width: 600px`", "`max-width: 600px`"], ["Di HP ia mengikuti layar, di laptop berhenti di 600.", "On a phone it follows the screen, on a laptop it stops at 600."]],
      [["`overflow-x: hidden` di `body`", "`overflow-x: hidden` on `body`"], ["Itu memotong isinya, jadi sebagian tidak bisa dibaca.", "That cuts off content, so part of it cannot be read."]],
      [["`width: 320px`", "`width: 320px`"], ["Di laptop kotaknya menjadi terlalu sempit.", "On a laptop the box is then too narrow."]],
      [["`min-width: 600px`", "`min-width: 600px`"], ["Itu melarangnya menyempit, jadi masalahnya sama.", "That forbids shrinking, so the problem stays."]],
    ],
  ),
  gap(
    "css-resp-06",
    [
      ["Foto yang tidak gepeng", "Photos that are not squashed"],
      ["Lengkapi: gambar tidak boleh lebih lebar dari tempatnya, foto kartu selalu berbentuk 4 banding 3, dan dipotong supaya pas.", "Complete it: images may not be wider than their place, card photos always have a 4 by 3 shape and are cropped to fit."],
      ["Batas lebar 100%, perbandingan sisi, lalu nilai yang juga dipakai di `background-size`.", "A width limit of 100%, a ratio of sides, then a value you also know from `background-size`."],
      ["`object-fit: cover` memotong foto, tidak menariknya.", "`object-fit: cover` crops a photo instead of stretching it."],
    ],
    "img { [[0]]: 100%; }\n\n.card img {\n  width: 100%;\n  [[1]]: 4 / 3;\n  object-fit: [[2]];\n}",
    [["max-width"], ["aspect-ratio"], ["cover"]],
  ),
  build(
    "css-resp-07",
    [
      ["Muat di layar kecil", "Fit a small screen"],
      ["Layar HP-nya 300 piksel. Buat `.banner` tidak lebih lebar dari layarnya (batasnya tetap 600), izinkan `.tags` pindah baris, dan bentuk `.photo` menjadi 2 banding 1.", "The phone's screen is 300 pixels wide. Keep `.banner` within it (its limit stays 600), let `.tags` wrap and give `.photo` a 2 by 1 shape."],
      ["Ganti `width` tetap dengan `max-width`. Untuk bentuk, pakai `aspect-ratio`.", "Replace the fixed `width` with `max-width`. For the shape, use `aspect-ratio`."],
      ["Lebar 300 dengan bentuk 2 banding 1 menghasilkan tinggi 150.", "A width of 300 with a 2 by 1 shape gives a height of 150."],
    ],
    '<style>\n  .phone { width: 300px; }\n  .banner { width: 600px; background: gold; }\n  .tags { display: flex; }\n  .photo { background: firebrick; }\n</style>\n\n<div class="phone">\n  <div class="banner">Rani</div>\n  <div class="tags"><span>Donat</span><span>Bolu</span></div>\n  <div class="photo"></div>\n</div>\n',
    '<style>\n  .phone { width: 300px; }\n  .banner { max-width: 600px; background: gold; }\n  .tags { display: flex; flex-wrap: wrap; }\n  .photo { background: firebrick; aspect-ratio: 2 / 1; }\n</style>\n\n<div class="phone">\n  <div class="banner">Rani</div>\n  <div class="tags"><span>Donat</span><span>Bolu</span></div>\n  <div class="photo"></div>\n</div>\n',
    [
      [["`.banner` muat di 300 piksel", "`.banner` fits in 300 pixels"], { selector: ".banner", style: { width: "300px" } }],
      [["Batasnya masih 600 piksel", "Its limit is still 600 pixels"], { selector: ".banner", style: { "max-width": "600px" } }],
      [["`.tags` boleh pindah baris", "`.tags` may wrap"], { selector: ".tags", style: { "flex-wrap": "wrap" } }],
      [["`.photo` setinggi 150 piksel", "`.photo` is 150 pixels tall"], { selector: ".photo", style: { height: "150px", "aspect-ratio": "2 / 1" } }],
    ],
  ),
];
