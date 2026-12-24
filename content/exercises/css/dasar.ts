import { ask, build, gap, order } from "@/lib/exercise-pack";

/** Modules 1 to 3: rules, selectors and the cascade. */
export const dasar = [
  ask(
    "css-pengenalan-05",
    ["Nama setiap bagian", "The name of each part"],
    ["Di aturan `h1 { color: firebrick; }`, mana yang disebut **properti**?", "In the rule `h1 { color: firebrick; }`, which part is the **property**?"],
    ["Properti menjawab: apa yang diatur?", "A property answers: what is being set?"],
    [
      [["`color`", "`color`"], ["Properti adalah hal yang diatur, di sini warna tulisannya.", "The property is what you set, here the text colour."]],
      [["`h1`", "`h1`"], ["Itu selektor: elemen mana yang diatur.", "That is the selector: which element to style."]],
      [["`firebrick`", "`firebrick`"], ["Itu nilai: diatur menjadi apa.", "That is the value: what it is set to."]],
      [["`{ }`", "`{ }`"], ["Kurung hanya membungkus deklarasinya.", "The braces only wrap the declarations."]],
    ],
  ),
  gap(
    "css-pengenalan-06",
    [
      ["Aturan pertamamu", "Your first rule"],
      ["Lengkapi aturan supaya semua paragraf berwarna `seagreen` dan hurufnya 20 piksel.", "Complete the rule so every paragraph is `seagreen` with 20-pixel text."],
      ["Mulai dengan nama tag. Setelah properti ada tanda titik dua.", "Start with the tag's name. A colon follows the property."],
      ["Selektor, lalu `properti: nilai;` di dalam kurung.", "The selector, then `property: value;` inside the braces."],
    ],
    "[[0]] {\n  [[1]]: seagreen;\n  font-size: [[2]];\n}",
    [["p"], ["color"], ["20px"]],
  ),
  build(
    "css-pengenalan-07",
    [
      ["Cari titik koma yang hilang", "Find the missing semicolon"],
      ["Aturan ini tidak bekerja sama sekali. Betulkan supaya judulnya `firebrick` dan hurufnya 40 piksel.", "This rule does nothing at all. Fix it so the title is `firebrick` with 40-pixel text."],
      ["Lihat akhir setiap baris di dalam kurung.", "Look at the end of each line inside the braces."],
      ["Tanpa `;`, dua baris terbaca sebagai satu nilai yang aneh, jadi keduanya dilewati.", "Without the `;`, two lines are read as one odd value, so both are skipped."],
    ],
    "<style>\n  h1 {\n    color: firebrick\n    font-size: 40px;\n  }\n</style>\n\n<h1>Rani</h1>\n",
    "<style>\n  h1 {\n    color: firebrick;\n    font-size: 40px;\n  }\n</style>\n\n<h1>Rani</h1>\n",
    [
      [["Warnanya `firebrick`", "Its colour is `firebrick`"], { selector: "h1", style: { color: "rgb(178, 34, 34)" } }],
      [["Hurufnya 40 piksel", "Its text is 40 pixels"], { selector: "h1", style: { "font-size": "40px" } }],
      [["Judulnya masih `Rani`", "The title still says `Rani`"], { selector: "h1", text: "Rani" }],
    ],
  ),

  ask(
    "css-pasang-05",
    ["Lima halaman, satu warna", "Five pages, one colour"],
    ["Toko Rani punya lima halaman. Warna utamanya sering diganti. Di mana CSS-nya sebaiknya ditulis?", "Rani's shop has five pages. The main colour changes often. Where should the CSS go?"],
    ["Pilih tempat yang cukup diubah sekali.", "Choose the place you only have to change once."],
    [
      [["Di `style.css`, dihubungkan dari semua halaman", "In `style.css`, linked from every page"], ["Satu perubahan langsung berlaku di kelima halaman.", "One change applies to all five pages at once."]],
      [["Di `<style>` setiap halaman", "In a `<style>` on every page"], ["Kamu harus mengubah lima file setiap kali.", "You would change five files every time."]],
      [["Di atribut `style` setiap judul", "In the `style` attribute of every title"], ["Setiap elemen harus diubah satu per satu.", "Each element would need its own change."]],
      [["Di `<body>` halaman pertama saja", "In the `<body>` of the first page only"], ["Halaman lain tidak ikut membacanya.", "The other pages do not read it."]],
    ],
  ),
  gap(
    "css-pasang-06",
    [
      ["Hubungkan dari folder lain", "Link from another folder"],
      ["File HTML ini ada di dalam folder `halaman`. `style.css` ada di luarnya, satu tingkat di atas. Lengkapi link-nya.", "This HTML file is inside a folder called `pages`. `style.css` is outside it, one level up. Complete the link."],
      ["`rel` menjelaskan jenis filenya. Dua titik berarti naik satu folder.", "`rel` says what kind of file it is. Two dots mean one folder up."],
      ["`../style.css` dibaca: keluar satu folder, lalu cari `style.css`.", "Read `../style.css` as: leave this folder, then find `style.css`."],
    ],
    '<link rel="[[0]]" [[1]]="[[2]]" />',
    [["stylesheet"], ["href"], ["../style.css"]],
  ),
  build(
    "css-pasang-07",
    [
      ["Pindahkan gaya yang menempel", "Move the glued-on styles"],
      ["Ketiga paragraf punya atribut `style` yang sama. Hapus ketiganya, lalu tulis **satu** aturan untuk `p` di `<style>`. Tampilannya harus tetap sama.", "All three paragraphs have the same `style` attribute. Remove them and write **one** rule for `p` in `<style>`. The page must look the same."],
      ["Isi atributnya bisa disalin ke dalam kurung aturan `p`.", "You can copy the attribute's content into the braces of the `p` rule."],
      ["Sekarang warnanya cukup diganti di satu tempat.", "Now the colour changes in one place."],
    ],
    '<style>\n\n</style>\n\n<p style="color: seagreen">Donat</p>\n<p style="color: seagreen">Bolu</p>\n<p style="color: seagreen">Nastar</p>\n',
    "<style>\n  p { color: seagreen; }\n</style>\n\n<p>Donat</p>\n<p>Bolu</p>\n<p>Nastar</p>\n",
    [
      [["Tidak ada lagi atribut `style`", "There are no `style` attributes left"], { selector: "[style]", exists: false }],
      [["Masih ada tiga paragraf", "There are still three paragraphs"], { selector: "p", count: 3 }],
      [["Paragraf pertama tetap hijau", "The first paragraph is still green"], { selector: "p:first-of-type", style: { color: "rgb(46, 139, 87)" } }],
      [["Paragraf terakhir tetap hijau", "The last paragraph is still green"], { selector: "p:last-of-type", style: { color: "rgb(46, 139, 87)" } }],
    ],
  ),

  ask(
    "css-selektor-05",
    ["Dengan atau tanpa spasi", "With or without a space"],
    ["HTML-nya: `<div class=\"card\"><span class=\"price\">Rp4.000</span></div>`. Selektor mana yang mengenai harganya?", "The HTML is `<div class=\"card\"><span class=\"price\">4,000</span></div>`. Which selector hits the price?"],
    ["Harganya ada **di dalam** kartu, bukan kartunya sendiri.", "The price is **inside** the card, it is not the card itself."],
    [
      [["`.card .price`", "`.card .price`"], ["Spasi berarti \"di dalam\".", "A space means \"inside\"."]],
      [["`.card.price`", "`.card.price`"], ["Tanpa spasi berarti satu elemen yang punya kedua class.", "No space means one element with both classes."]],
      [["`card price`", "`card price`"], ["Tanpa titik, itu mencari tag `<card>` dan `<price>`.", "Without dots it looks for tags `<card>` and `<price>`."]],
      [["`#card .price`", "`#card .price`"], ["Pagar mencari id, bukan class.", "The hash looks for an id, not a class."]],
    ],
  ),
  gap(
    "css-selektor-06",
    [
      ["Class, id, dan keduanya", "Class, id and both"],
      ["Isi selektornya: semua elemen ber-class `price`, elemen dengan id `promo`, lalu `h2` **atau** `h3`.", "Fill in the selectors: every element with class `price`, the element with id `promo`, then `h2` **or** `h3`."],
      ["Titik untuk class, pagar untuk id, dan satu tanda untuk \"atau\".", "A dot for a class, a hash for an id, and one sign for \"or\"."],
      ["Koma memisahkan selektor yang memakai aturan yang sama.", "A comma separates selectors that share a rule."],
    ],
    "[[0]] { color: seagreen; }\n[[1]] { background: gold; }\nh2[[2]] h3 { color: firebrick; }",
    [[".price"], ["#promo"], [","]],
  ),
  build(
    "css-selektor-07",
    [
      ["Kartu promo berbeda sendiri", "The offer card stands out"],
      ["Buat **semua** `.card` punya `padding` 16 piksel. Kartu yang **juga** `promo` mendapat latar `gold`. Jangan ubah HTML-nya.", "Give **every** `.card` 16 pixels of `padding`. The card that is **also** `promo` gets a `gold` background. Do not change the HTML."],
      ["Class yang kedua cukup dipilih dengan namanya sendiri, atau digabung tanpa spasi.", "Select the second class by its own name, or join both without a space."],
      ["Satu elemen boleh mendapat gaya dari beberapa aturan sekaligus.", "One element can take styles from several rules at once."],
    ],
    '<style>\n\n</style>\n\n<div class="card promo">Nastar</div>\n<div class="card">Bolu</div>\n<p class="promo-note">Rani</p>\n',
    '<style>\n  .card { padding: 16px; }\n  .card.promo { background: gold; }\n</style>\n\n<div class="card promo">Nastar</div>\n<div class="card">Bolu</div>\n<p class="promo-note">Rani</p>\n',
    [
      [["Kartu Nastar punya `padding` 16 piksel", "The Nastar card has 16 pixels of `padding`"], { selector: ".card.promo", style: { "padding-top": "16px", "padding-left": "16px" } }],
      [["Kartu Bolu juga", "The Bolu card does too"], { selector: ".card:not(.promo)", style: { "padding-top": "16px", "padding-left": "16px" } }],
      [["Latar kartu promo `gold`", "The offer card's background is `gold`"], { selector: ".card.promo", style: { "background-color": "rgb(255, 215, 0)" } }],
      [["Kartu Bolu tidak ikut berlatar emas", "The Bolu card has no gold background"], { selector: ".card:not(.promo)", style: { "background-color": "rgba(0, 0, 0, 0)" } }],
    ],
  ),

  ask(
    "css-combinator-05",
    ["Kenapa tidak bekerja?", "Why does it not work?"],
    ["HTML-nya `<nav><ul><li><a>Menu</a></li></ul></nav>`. Aturan `nav > a { color: red; }` tidak berpengaruh. Kenapa?", "The HTML is `<nav><ul><li><a>Menu</a></li></ul></nav>`. The rule `nav > a { color: red; }` does nothing. Why?"],
    ["Siapa induk langsung dari `<a>`?", "Who is the direct parent of the `<a>`?"],
    [
      [["`<a>` bukan anak langsung `<nav>`", "The `<a>` is not a direct child of `<nav>`"], ["Induk langsungnya `<li>`. Pakai `nav a`.", "Its direct parent is `<li>`. Use `nav a`."]],
      [["`>` hanya bekerja untuk class", "`>` only works with classes"], ["`>` bekerja dengan selektor apa pun.", "`>` works with any selector."]],
      [["Warna link tidak bisa diubah", "Link colours cannot be changed"], ["Bisa, asal selektornya mengenai `<a>`.", "They can, as long as the selector hits the `<a>`."]],
      [["Harus ditulis `a > nav`", "It must be `a > nav`"], ["Itu berarti `<nav>` di dalam `<a>`.", "That means a `<nav>` inside an `<a>`."]],
    ],
  ),
  gap(
    "css-combinator-06",
    [
      ["Pilih tanpa class", "Select without classes"],
      ["Isi tandanya: paragraf **tepat setelah** `h2`, `li` yang menjadi anak **langsung** `.menu`, lalu link yang alamatnya **diawali** `tel:`.", "Fill in the signs: the paragraph **right after** an `h2`, the `li` that are **direct** children of `.menu`, then links whose address **starts with** `tel:`."],
      ["Tambah untuk tetangga, panah untuk anak. \"Diawali\" memakai tanda topi sebelum `=`.", "Plus for a neighbour, an arrow for a child. \"Starts with\" uses a caret before `=`."],
      ["`^=` diawali, `$=` diakhiri.", "`^=` starts with, `$=` ends with."],
    ],
    'h2 [[0]] p { color: gray; }\n.menu [[1]] li { font-weight: bold; }\na[href[[2]]"tel:"] { color: seagreen; }',
    [["+"], [">"], ["^="]],
  ),
  build(
    "css-combinator-07",
    [
      ["Hanya menu atas", "Only the top menu"],
      ["Hilangkan titik daftar (`list-style: none`) **hanya** pada `ul` di dalam `nav`, dan beri link berakhiran `.pdf` warna `firebrick`. Jangan menambah class.", "Remove the bullets (`list-style: none`) **only** from the `ul` inside `nav`, and make links ending in `.pdf` `firebrick`. Do not add classes."],
      ["Selektor pertama memakai spasi. Yang kedua memakai kurung siku dan `$=`.", "The first selector uses a space. The second uses square brackets and `$=`."],
      ["Letak dan isi atribut sudah cukup untuk memilih, jadi HTML-nya tetap bersih.", "Position and attributes are enough to select, so the HTML stays clean."],
    ],
    '<style>\n\n</style>\n\n<nav>\n  <ul>\n    <li><a href="#menu">Menu</a></li>\n    <li><a href="menu.pdf">PDF</a></li>\n  </ul>\n</nav>\n\n<main>\n  <ul>\n    <li>Nastar</li>\n  </ul>\n</main>\n',
    '<style>\n  nav ul { list-style: none; }\n  a[href$=".pdf"] { color: firebrick; }\n</style>\n\n<nav>\n  <ul>\n    <li><a href="#menu">Menu</a></li>\n    <li><a href="menu.pdf">PDF</a></li>\n  </ul>\n</nav>\n\n<main>\n  <ul>\n    <li>Nastar</li>\n  </ul>\n</main>\n',
    [
      [["Menu di `nav` tanpa titik", "The menu in `nav` has no bullets"], { selector: "nav ul", style: { "list-style-type": "none" } }],
      [["Daftar di `main` tetap bertitik", "The list in `main` keeps its bullets"], { selector: "main ul", style: { "list-style-type": "disc" } }],
      [["Link PDF berwarna `firebrick`", "The PDF link is `firebrick`"], { selector: 'a[href="menu.pdf"]', style: { color: "rgb(178, 34, 34)" } }],
      [["Tidak ada class baru", "No classes were added"], { selector: "[class]", exists: false }],
    ],
  ),

  ask(
    "css-pseudo-05",
    ["Tanda untuk pengguna keyboard", "A sign for keyboard users"],
    ["Budi mengisi form hanya dengan `Tab`. Keadaan mana yang harus kamu beri gaya supaya dia tahu posisinya?", "Budi fills in forms with only `Tab`. Which state must you style so they know where they are?"],
    ["Bukan yang muncul karena mouse.", "Not the one a mouse triggers."],
    [
      [["`:focus-visible`", "`:focus-visible`"], ["Berlaku saat elemen dipilih dengan keyboard.", "It applies when an element is chosen with the keyboard."]],
      [["`:hover`", "`:hover`"], ["Itu untuk mouse di atas elemen.", "That is for a mouse over the element."]],
      [["`:checked`", "`:checked`"], ["Itu untuk checkbox atau radio yang dipilih.", "That is for a chosen checkbox or radio."]],
      [["`:first-child`", "`:first-child`"], ["Itu memilih dari urutan, bukan keadaan.", "That selects by order, not by state."]],
    ],
  ),
  gap(
    "css-pseudo-06",
    [
      ["Keadaan dan urutan", "State and order"],
      ["Isi: saat mouse di atas tombol, setiap baris **genap**, dan kartu yang **bukan** `.promo`.", "Fill in: when the mouse is over the button, every **even** row, and cards that are **not** `.promo`."],
      ["Genap dalam bahasa Inggris: even. \"Bukan\" adalah not.", "The words are the English ones: hover, even, not."],
      ["Titik dua menempel pada selektornya, tanpa spasi.", "The colon touches its selector, with no space."],
    ],
    "button:[[0]] { background: darkred; }\ntr:nth-child([[1]]) { background: #fef3c7; }\n.card:[[2]](.promo) { opacity: 0.8; }",
    [["hover"], ["even", "2n"], ["not"]],
  ),
  build(
    "css-pseudo-07",
    [
      ["Daftar belang", "A striped list"],
      ["Tanpa mengubah HTML: item **pertama** tebal (`bold`), dan setiap item **genap** berlatar `gold`.", "Without changing the HTML: make the **first** item `bold` and give every **even** item a `gold` background."],
      ["Pakai `:first-child` dan `:nth-child()`.", "Use `:first-child` and `:nth-child()`."],
      ["Kalau daftarnya bertambah, belangnya otomatis menyesuaikan.", "If the list grows, the stripes adjust by themselves."],
    ],
    "<style>\n\n</style>\n\n<ul>\n  <li>Donat</li>\n  <li>Bolu</li>\n  <li>Nastar</li>\n  <li>Pai</li>\n</ul>\n",
    "<style>\n  li:first-child { font-weight: bold; }\n  li:nth-child(even) { background: gold; }\n</style>\n\n<ul>\n  <li>Donat</li>\n  <li>Bolu</li>\n  <li>Nastar</li>\n  <li>Pai</li>\n</ul>\n",
    [
      [["Item pertama tebal", "The first item is bold"], { selector: "li:nth-child(1)", style: { "font-weight": "700", "background-color": "rgba(0, 0, 0, 0)" } }],
      [["Item kedua berlatar `gold`, tidak tebal", "The second item is `gold`, not bold"], { selector: "li:nth-child(2)", style: { "font-weight": "400", "background-color": "rgb(255, 215, 0)" } }],
      [["Item ketiga biasa", "The third item is plain"], { selector: "li:nth-child(3)", style: { "background-color": "rgba(0, 0, 0, 0)" } }],
      [["Item keempat berlatar `gold`", "The fourth item is `gold`"], { selector: "li:nth-child(4)", style: { "background-color": "rgb(255, 215, 0)" } }],
      [["HTML-nya tidak berubah", "The HTML did not change"], { selector: "li[class], li[style], li b", exists: false }],
    ],
  ),

  ask(
    "css-pseudoel-05",
    ["Labelnya tidak muncul", "The label does not show"],
    ["`.promo::before { background: red; padding: 4px; }` tidak menampilkan apa pun. Apa yang kurang?", "`.promo::before { background: red; padding: 4px; }` shows nothing. What is missing?"],
    ["Satu properti wajib ada, walaupun isinya kosong.", "One property is required, even if it is empty."],
    [
      [["`content`", "`content`"], ["Tanpa `content`, kotaknya tidak dibuat. Isi kosong pun boleh: `content: \"\"`.", "Without `content` the box is not created. Even empty is fine: `content: \"\"`."]],
      [["`color`", "`color`"], ["Warna tulisan tidak menentukan muncul atau tidaknya kotak.", "The text colour does not decide whether the box exists."]],
      [["Elemen `<before>` di HTML", "A `<before>` element in the HTML"], ["Kotaknya dibuat oleh CSS, bukan ditulis di HTML.", "CSS creates the box, you do not write it in HTML."]],
      [["`!important`", "`!important`"], ["Tidak ada aturan lain yang mengalahkannya.", "No other rule is beating it."]],
    ],
  ),
  order(
    "css-pseudoel-06",
    [
      ["Garis di bawah judul", "A line below the title"],
      ["Susun supaya setiap `h2` mendapat garis emas di bawah tulisannya. Mulai dari `content`, lalu `display`, lebar, tinggi, dan warna.", "Arrange it so each `h2` gets a gold line below its text. Start with `content`, then `display`, width, height and colour."],
      ["Aturan dibuka dengan selektor dan `{`, lalu ditutup dengan `}`.", "A rule opens with its selector and `{`, and closes with `}`."],
      ["`display: block` membuat `width` dan `height` berlaku.", "`display: block` makes `width` and `height` work."],
    ],
    ["h2::after {", '  content: "";', "  display: block;", "  width: 60px;", "  height: 4px;", "  background: gold;", "}"],
  ),
  build(
    "css-pseudoel-07",
    [
      ["Kotak warna tanpa HTML", "A colour box without HTML"],
      ["Tambahkan garis dengan `h2::after`: `content` kosong, `display: block`, dan `height` 6 piksel. Tinggi `h2` harus menjadi 46 piksel. Jangan ubah HTML atau aturan yang ada.", "Add a line with `h2::after`: empty `content`, `display: block` and a `height` of 6 pixels. The `h2` must become 46 pixels tall. Do not change the HTML or the existing rule."],
      ["Tulisannya setinggi 40 piksel. Garismu menambah 6.", "The text is 40 pixels tall. Your line adds 6."],
      ["`::after` ada di dalam elemennya, jadi ikut menambah tingginya.", "`::after` is inside the element, so it adds to its height."],
    ],
    "<style>\n  h2 { font-size: 30px; line-height: 40px; }\n\n</style>\n\n<h2>Menu</h2>\n",
    '<style>\n  h2 { font-size: 30px; line-height: 40px; }\n  h2::after {\n    content: "";\n    display: block;\n    height: 6px;\n    background: gold;\n  }\n</style>\n\n<h2>Menu</h2>\n',
    [
      [["Tinggi `h2` 46 piksel", "The `h2` is 46 pixels tall"], { selector: "h2", style: { height: "46px" } }],
      [["Tulisannya masih `Menu`", "The text still says `Menu`"], { selector: "h2", text: "Menu" }],
      [["`h2` tidak diberi `padding`", "The `h2` got no `padding`"], { selector: "h2", style: { "padding-bottom": "0px", "line-height": "40px" } }],
      [["Tidak ada elemen baru di dalamnya", "There are no new elements inside"], { selector: "h2 *", exists: false }],
    ],
  ),

  ask(
    "css-spesifik-05",
    ["Siapa yang menang?", "Which one wins?"],
    ["`.card .price { color: green; }` ditulis di atas. Di bawahnya ada `.price { color: red; }`. Harga di dalam kartu berwarna apa?", "`.card .price { color: green; }` comes first. Below it is `.price { color: red; }`. What colour is a price inside a card?"],
    ["Hitung class-nya dulu. Urutan baru dipakai kalau jumlahnya sama.", "Count the classes first. Order only matters when they are equal."],
    [
      [["Hijau, karena dua class mengalahkan satu", "Green, because two classes beat one"], ["Kekuatannya 0-2-0 melawan 0-1-0.", "Its strength is 0-2-0 against 0-1-0."]],
      [["Merah, karena ditulis terakhir", "Red, because it comes last"], ["Urutan hanya menentukan kalau kekuatannya sama.", "Order only decides when they are equally strong."]],
      [["Hitam, karena keduanya bertabrakan", "Black, because they clash"], ["Selalu ada satu yang menang.", "One of them always wins."]],
      [["Campuran merah dan hijau", "A mix of red and green"], ["CSS tidak mencampur nilai.", "CSS does not mix values."]],
    ],
  ),
  order(
    "css-spesifik-06",
    [
      ["Dari yang terlemah", "From the weakest"],
      ["Urutkan selektor dari yang **paling lemah** ke yang **paling kuat**.", "Order the selectors from the **weakest** to the **strongest**."],
      ["Hitung id, lalu class, lalu tag. Bandingkan dari kiri.", "Count ids, then classes, then tags. Compare from the left."],
      ["0-0-1, 0-1-0, 0-1-1, 0-2-0, lalu 1-0-0.", "0-0-1, 0-1-0, 0-1-1, 0-2-0, then 1-0-0."],
    ],
    ["p", ".price", "p.price", ".card .price", "#promo"],
  ),
  build(
    "css-spesifik-07",
    [
      ["Turunkan kekuatannya", "Lower its strength"],
      ["Harga promo harus `firebrick`, tapi tetap hijau karena ada aturan yang memakai id. Ganti selektor `#list .price` supaya hanya memakai class. Jangan memakai `!important`, dan jangan ubah HTML-nya.", "The offer price should be `firebrick`, but it stays green because a rule uses an id. Change the selector `#list .price` to use only a class. Do not use `!important` or change the HTML."],
      ["Aturan umum cukup satu class. Aturan promo punya dua, jadi menang.", "One class is enough for the general rule. The offer rule has two, so it wins."],
      ["Tanpa id, `.promo .price` menang dengan dua class melawan satu.", "Without the id, `.promo .price` wins with two classes against one."],
    ],
    '<style>\n  #list .price { color: seagreen; }\n  .promo .price { color: firebrick; }\n</style>\n\n<div id="list">\n  <p>Bolu <span class="price">38</span></p>\n  <p class="promo">Nastar <span class="price">50</span></p>\n</div>\n',
    '<style>\n  .price { color: seagreen; }\n  .promo .price { color: firebrick; }\n</style>\n\n<div id="list">\n  <p>Bolu <span class="price">38</span></p>\n  <p class="promo">Nastar <span class="price">50</span></p>\n</div>\n',
    [
      [["Harga promo `firebrick`", "The offer price is `firebrick`"], { selector: ".promo .price", style: { color: "rgb(178, 34, 34)" } }],
      [["Harga biasa tetap `seagreen`", "The normal price is still `seagreen`"], { selector: "p:not(.promo) .price", style: { color: "rgb(46, 139, 87)" } }],
      [["HTML-nya tidak berubah", "The HTML did not change"], { selector: "#list .price:not([style])", count: 2 }],
    ],
  ),

  ask(
    "css-cascade-05",
    ["Mana yang turun?", "Which one passes down?"],
    ["Rani mengatur empat properti di `body`. Mana yang ikut dipakai paragraf di dalamnya?", "Rani sets four properties on `body`. Which one do the paragraphs inside take over?"],
    ["Yang tentang teks turun, yang tentang kotak tidak.", "Text properties pass down, box properties do not."],
    [
      [["`font-family`", "`font-family`"], ["Gaya teks diwariskan ke semua isi di dalamnya.", "Text styles are inherited by everything inside."]],
      [["`padding`", "`padding`"], ["Jarak adalah urusan kotak masing-masing.", "Spacing belongs to each box."]],
      [["`border`", "`border`"], ["Kalau garis diwariskan, setiap paragraf akan bergaris.", "If borders were inherited, every paragraph would have one."]],
      [["`width`", "`width`"], ["Setiap kotak menghitung lebarnya sendiri.", "Each box works out its own width."]],
    ],
  ),
  gap(
    "css-cascade-06",
    [
      ["Ikut induknya", "Follow the parent"],
      ["Tombol harus memakai huruf halaman, dan link di `nav` harus memakai warna `nav`. Isi kata yang berarti \"ikut induknya\", lalu properti warnanya.", "Buttons should use the page's font, and links in `nav` the colour of `nav`. Fill in the word for \"follow the parent\", then the colour property."],
      ["Kata itu berarti \"mewarisi\" dalam bahasa Inggris.", "The word means to receive something from a parent."],
      ["Browser punya aturan sendiri untuk tombol dan link. `inherit` membuat keduanya ikut induknya.", "Browsers have their own rules for buttons and links. `inherit` makes them follow the parent."],
    ],
    "button {\n  font: [[0]];\n}\n\nnav a {\n  [[1]]: [[2]];\n}",
    [["inherit"], ["color"], ["inherit"]],
  ),
  build(
    "css-cascade-07",
    [
      ["Tulis sekali di atas", "Write it once at the top"],
      ["Atur `color: dimgray` dan `font-size: 20px` **hanya** di `main`, hapus aturan `p` dan `li`, lalu buat link ikut warna induknya.", "Set `color: dimgray` and `font-size: 20px` **only** on `main`, remove the `p` and `li` rules, then make the link take its parent's colour."],
      ["Paragraf dan daftar mewarisi dari `main`. Link butuh `color: inherit`.", "Paragraphs and lists inherit from `main`. The link needs `color: inherit`."],
      ["Aturan yang sama tidak perlu ditulis di setiap elemen.", "The same rule does not need repeating on every element."],
    ],
    '<style>\n  p { color: dimgray; font-size: 20px; }\n  li { color: dimgray; font-size: 20px; }\n</style>\n\n<main>\n  <p>Rani <a href="#menu">Menu</a></p>\n  <ul>\n    <li>Nastar</li>\n  </ul>\n</main>\n',
    '<style>\n  main { color: dimgray; font-size: 20px; }\n  a { color: inherit; }\n</style>\n\n<main>\n  <p>Rani <a href="#menu">Menu</a></p>\n  <ul>\n    <li>Nastar</li>\n  </ul>\n</main>\n',
    [
      [["Gayanya ada di `main`", "The styles are on `main`"], { selector: "main", style: { color: "rgb(105, 105, 105)", "font-size": "20px" } }],
      [["Paragraf ikut", "The paragraph follows"], { selector: "p", style: { color: "rgb(105, 105, 105)", "font-size": "20px" } }],
      [["Daftar ikut", "The list follows"], { selector: "li", style: { color: "rgb(105, 105, 105)", "font-size": "20px" } }],
      [["Link ikut warna induknya", "The link takes its parent's colour"], { selector: "a", style: { color: "rgb(105, 105, 105)" } }],
    ],
  ),
];
