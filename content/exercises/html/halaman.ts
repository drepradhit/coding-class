import { ask, build, gap, order } from "@/lib/exercise-pack";

/** Modules 5 to 7: page structure, forms and the head. */
export const halaman = [
  ask(
    "html-block-05",
    ["Siapa yang pindah baris?", "Which one starts a new line?"],
    ["Rani menulis empat elemen berurutan. Mana yang selalu mulai di baris baru?", "Rani writes four elements in a row. Which one always starts on a new line?"],
    ["Elemen block selebar halaman. Elemen inline mengalir di dalam kalimat.", "Block elements are as wide as the page. Inline elements flow in a sentence."],
    [
      [["`<p>`", "`<p>`"], ["Paragraf adalah block, jadi memakai barisnya sendiri.", "A paragraph is a block, so it takes its own line."]],
      [["`<a>`", "`<a>`"], ["Link mengalir di dalam kalimat.", "A link flows inside a sentence."]],
      [["`<strong>`", "`<strong>`"], ["Teks penting tetap di dalam kalimatnya.", "Important text stays in its sentence."]],
      [["`<span>`", "`<span>`"], ["`<span>` hanya menandai beberapa kata.", "`<span>` only marks a few words."]],
    ],
  ),
  ask(
    "html-block-06",
    ["Daftar di dalam paragraf", "A list inside a paragraph"],
    ["Rani menulis `<p>Rasa: <ul>...</ul></p>`. Di DevTools, `<ul>`-nya ada **di luar** `<p>`. Kenapa?", "Rani writes `<p>Flavours: <ul>...</ul></p>`. In DevTools the `<ul>` is **outside** the `<p>`. Why?"],
    ["Paragraf hanya boleh berisi teks dan elemen inline.", "A paragraph may hold only text and inline elements."],
    [
      [["Browser menutup `<p>` begitu bertemu `<ul>`", "The browser closes `<p>` as soon as it meets `<ul>`"], ["`<ul>` adalah block, jadi tidak boleh ada di dalam paragraf.", "`<ul>` is a block, so it may not be inside a paragraph."]],
      [["DevTools salah menampilkan", "DevTools shows it wrongly"], ["DevTools memperlihatkan halaman yang sebenarnya dibuat browser.", "DevTools shows the page the browser really built."]],
      [["`<ul>` belum ditutup", "`<ul>` was not closed"], ["Tag penutupnya sudah ada.", "Its closing tag is there."]],
      [["Daftar harus ditulis di `<head>`", "Lists belong in `<head>`"], ["`<head>` tidak berisi isi halaman.", "`<head>` holds no page content."]],
    ],
  ),
  build(
    "html-block-07",
    [
      ["Keluarkan daftarnya", "Take the list out"],
      ["Betulkan susunannya: paragraf hanya berisi `Menu:`, lalu daftarnya berdiri sendiri. Tidak boleh ada paragraf kosong.", "Fix the structure: the paragraph holds only `Menu:`, and the list stands on its own. There must be no empty paragraph."],
      ["Pindahkan `</p>` ke tempat paragrafnya benar-benar selesai.", "Move `</p>` to where the paragraph really ends."],
      ["`</p>` yang tertinggal di bawah membuat paragraf kosong baru. Sekarang jumlahnya tepat satu.", "The leftover `</p>` created a new empty paragraph. Now there is exactly one."],
    ],
    "<p>Menu:\n  <ul>\n    <li>Nastar</li>\n    <li>Bolu</li>\n  </ul>\n</p>\n",
    "<p>Menu:</p>\n<ul>\n  <li>Nastar</li>\n  <li>Bolu</li>\n</ul>\n",
    [
      [["Hanya ada satu paragraf", "There is only one paragraph"], { selector: "p", count: 1 }],
      [["Paragrafnya berisi `Menu:`", "The paragraph says `Menu:`"], { selector: "p", text: "Menu:" }],
      [["Daftarnya masih berisi dua item", "The list still has two items"], { selector: "ul > li", count: 2 }],
    ],
  ),

  ask(
    "html-div-05",
    ["`class` atau `id`?", "`class` or `id`?"],
    ["Ada 12 kartu kue yang harus tampil sama. Bagaimana menamainya?", "Twelve cake cards must look the same. How should you name them?"],
    ["Satu nama harus bisa dipakai di banyak elemen.", "One name has to work on many elements."],
    [
      [["Semua diberi `class=\"card\"`", "Give all of them `class=\"card\"`"], ["Satu class boleh dipakai di banyak elemen, jadi satu aturan CSS cukup.", "A class can be used on many elements, so one CSS rule is enough."]],
      [["Semua diberi `id=\"card\"`", "Give all of them `id=\"card\"`"], ["`id` hanya boleh dipakai sekali di satu halaman.", "An `id` may be used only once per page."]],
      [["Diberi `id=\"card1\"` sampai `id=\"card12\"`", "Use `id=\"card1\"` to `id=\"card12\"`"], ["Kamu harus menulis 12 aturan CSS yang isinya sama.", "You would write the same CSS rule 12 times."]],
      [["Semua diberi `class=\".card\"`", "Give all of them `class=\".card\"`"], ["Titiknya hanya ditulis di CSS.", "The dot is only written in CSS."]],
    ],
  ),
  gap(
    "html-div-06",
    [
      ["Kartu kue", "A cake card"],
      ["Isi elemen yang membungkus kartu, atribut untuk nama yang dipakai berkali-kali, dan elemen yang menandai harganya di dalam kalimat.", "Fill in the element that wraps the card, the attribute for a name used many times, and the element that marks the price inside the sentence."],
      ["Pembungkus block adalah singkatan dari \"division\". Yang inline hanya menandai beberapa kata.", "The block wrapper is short for \"division\". The inline one only marks a few words."],
      ["`<div>` dan `<span>` tidak punya arti. Pakai kalau tidak ada elemen yang lebih tepat.", "`<div>` and `<span>` have no meaning. Use them when nothing fits better."],
    ],
    ['<[[0]] [[1]]="card">\n  <h3>Donat Gula</h3>\n  <p>Harga <[[2]] class="price">Rp4.000</span></p>\n</div>', '<[[0]] [[1]]="card">\n  <h3>Sugar Donut</h3>\n  <p>Price <[[2]] class="price">4,000</span></p>\n</div>'],
    [["div"], ["class"], ["span"]],
  ),
  build(
    "html-div-07",
    [
      ["Kelompokkan menjadi kartu", "Group into cards"],
      ["Bungkus setiap judul dan harganya dengan `<div class=\"card\">`. Kartu Nastar juga mendapat class `promo`.", "Wrap each title and its price in a `<div class=\"card\">`. The Nastar card also gets the class `promo`."],
      ["Beberapa class ditulis di satu atribut, dipisah spasi.", "Several classes go in one attribute, separated by a space."],
      ["`class=\"card promo\"` berarti elemen itu mendapat gaya dari `.card` dan `.promo`.", "`class=\"card promo\"` gives the element the styles of both `.card` and `.promo`."],
    ],
    "<h3>Nastar</h3>\n<p>Rp50</p>\n\n<h3>Bolu</h3>\n<p>Rp38</p>\n",
    '<div class="card promo">\n  <h3>Nastar</h3>\n  <p>Rp50</p>\n</div>\n\n<div class="card">\n  <h3>Bolu</h3>\n  <p>Rp38</p>\n</div>\n',
    [
      [["Ada dua kartu", "There are two cards"], { selector: "div.card", count: 2 }],
      [["Setiap kartu berisi judulnya", "Each card holds its title"], { selector: "div.card > h3", count: 2 }],
      [["Setiap kartu berisi harganya", "Each card holds its price"], { selector: "div.card > p", count: 2 }],
      [["Hanya Nastar yang `promo`", "Only Nastar is `promo`"], { selector: "div.card.promo > h3", count: 1, text: "Nastar" }],
    ],
  ),

  gap(
    "html-semantic-05",
    [
      ["Kerangka halaman", "The page's frame"],
      ["Ganti `<div>` di setiap bagian dengan elemen yang tepat: pembuka, navigasi, isi utama, dan penutup.", "Give each part the right element instead of a `<div>`: opening, navigation, main content and closing."],
      ["Navigasi disingkat menjadi tiga huruf. Bagian penutup ada di \"kaki\" halaman.", "Navigation is shortened to three letters. The closing part sits at the \"foot\" of the page."],
      ["`<main>` hanya boleh ada satu, supaya pembaca layar bisa langsung melompat ke sana.", "There may be only one `<main>`, so a screen reader can jump straight to it."],
    ],
    ["<[[0]]>\n  <p>Toko Rani</p>\n  <[[1]]>...</nav>\n</header>\n<[[2]]>\n  <h1>Donat hangat setiap pagi</h1>\n</main>\n<[[3]]>© 2026</footer>", "<[[0]]>\n  <p>Rani's Shop</p>\n  <[[1]]>...</nav>\n</header>\n<[[2]]>\n  <h1>Warm donuts every morning</h1>\n</main>\n<[[3]]>© 2026</footer>"],
    [["header"], ["nav"], ["main"], ["footer"]],
  ),
  ask(
    "html-semantic-06",
    ["Artikel, bagian, atau div?", "Article, section or div?"],
    ["Setiap ulasan pembeli punya nama, bintang, dan isi. Elemen mana yang tepat untuk **satu** ulasan?", "Each customer review has a name, stars and text. Which element fits **one** review?"],
    ["Apakah ulasan itu masih masuk akal kalau disalin ke web lain?", "Would the review still make sense copied to another site?"],
    [
      [["`<article>`", "`<article>`"], ["Satu ulasan bisa berdiri sendiri di mana pun.", "A review can stand on its own anywhere."]],
      [["`<section>`", "`<section>`"], ["Cocok untuk bagian \"Ulasan\" yang berisi semuanya.", "That suits the \"Reviews\" part that holds all of them."]],
      [["`<aside>`", "`<aside>`"], ["Itu untuk isi sampingan, seperti promo.", "That is for side content, such as an offer."]],
      [["`<div>`", "`<div>`"], ["Bisa, tapi artinya hilang, padahal ada elemen yang tepat.", "It works but loses the meaning, and there is a better element."]],
    ],
  ),
  build(
    "html-semantic-07",
    [
      ["Beri arti pada div", "Give the divs a meaning"],
      ["Ganti setiap `<div>` dengan elemen yang sesuai namanya: `header`, `main`, `section`, dan `footer`. Isinya jangan diubah.", "Replace each `<div>` with the element that matches its name: `header`, `main`, `section` and `footer`. Do not change the content."],
      ["Ganti tag pembuka dan penutupnya. Class-nya boleh dihapus.", "Change both the opening and closing tags. You may remove the classes."],
      ["Tampilannya sama persis, tapi sekarang bagian-bagiannya bisa dikenali.", "It looks exactly the same, but now its parts can be recognised."],
    ],
    '<div class="header">\n  <p>Toko Rani</p>\n</div>\n<div class="main">\n  <div class="section">\n    <h2>Menu</h2>\n  </div>\n</div>\n<div class="footer">\n  <p>© 2026</p>\n</div>\n',
    "<header>\n  <p>Toko Rani</p>\n</header>\n<main>\n  <section>\n    <h2>Menu</h2>\n  </section>\n</main>\n<footer>\n  <p>© 2026</p>\n</footer>\n",
    [
      [["`<header>` berisi nama toko", "`<header>` holds the shop's name"], { selector: "header > p", text: "Toko Rani" }],
      [["`<section>` ada di dalam `<main>`", "`<section>` is inside `<main>`"], { selector: "main > section > h2", text: "Menu" }],
      [["`<footer>` berisi hak cipta", "`<footer>` holds the copyright"], { selector: "footer > p", text: "© 2026" }],
      [["Tidak ada `<div>` lagi", "No `<div>` is left"], { selector: "div", exists: false }],
    ],
  ),

  order(
    "html-layout-05",
    [
      ["Urutan mengerjakan halaman", "The order of building a page"],
      ["Kamu akan membuat halaman resep. Urutkan langkah kerjanya.", "You are going to build a recipe page. Put the steps in order."],
      ["Mulai dari yang paling mudah diubah: kertas. Pemeriksaan dilakukan paling akhir.", "Start with what is easiest to change: paper. Checking comes last."],
      ["Denah yang salah diperbaiki dalam semenit. Kode yang salah susunan butuh jauh lebih lama.", "A wrong sketch takes a minute to fix. Badly structured code takes far longer."],
    ],
    ["Gambar denahnya di kertas", "Tulis kerangka: `header`, `main`, `footer`", "Isi setiap bagian dengan teks dan foto", "Periksa semua link dan kodenya di validator"],
    ["Sketch the layout on paper", "Write the frame: `header`, `main`, `footer`", "Fill each part with text and photos", "Check every link and run the code through a validator"],
  ),
  ask(
    "html-layout-06",
    ["Judul utama halaman resep", "The recipe page's main title"],
    ["Halaman ini berisi resep Donat Gula di web Toko Rani. Apa isi `<h1>`-nya?", "This page holds the Sugar Donuts recipe on Rani's site. What goes in the `<h1>`?"],
    ["`<h1>` menjawab: halaman **ini** tentang apa?", "The `<h1>` answers: what is **this** page about?"],
    [
      [["`Donat Gula`", "`Sugar Donuts`"], ["Itu isi halamannya. Nama toko cukup ditulis di `<header>`.", "That is what the page is about. The shop's name goes in the `<header>`."]],
      [["`Toko Kue Rani`", "`Rani's Cake Shop`"], ["Itu nama webnya, dan sama di semua halaman.", "That is the site's name, the same on every page."]],
      [["`Selamat datang`", "`Welcome`"], ["Tidak memberi tahu apa pun tentang halamannya.", "It says nothing about the page."]],
      [["`Bahan`", "`Ingredients`"], ["Itu salah satu bagian, jadi memakai `<h2>`.", "That is one part of it, so it uses `<h2>`."]],
    ],
  ),
  build(
    "html-layout-07",
    [
      ["Susun halaman resep mini", "Build a mini recipe page"],
      ["Di dalam `<main>`, buat satu `<article>` berisi `<h1>` `Bolu`, daftar berpoin dengan **tiga** bahan, dan daftar bernomor dengan **dua** langkah. Setelah `<main>`, buat `<footer>`.", "Inside `<main>`, make one `<article>` with an `<h1>` `Bolu`, a bulleted list of **three** ingredients and a numbered list of **two** steps. After `<main>`, add a `<footer>`."],
      ["Tulis kerangkanya dulu: `article`, lalu `h1`, `ul`, dan `ol` di dalamnya. Isi bahan dan langkahnya bebas.", "Write the frame first: `article`, then `h1`, `ul` and `ol` inside it. The ingredients and steps are up to you."],
      ["Halaman besar pun disusun dengan cara ini: dari bagian terluar ke dalam.", "Even large pages are built this way: from the outside in."],
    ],
    "<main>\n\n</main>\n",
    "<main>\n  <article>\n    <h1>Bolu</h1>\n    <ul>\n      <li>4 telur</li>\n      <li>200 gram gula</li>\n      <li>200 gram tepung</li>\n    </ul>\n    <ol>\n      <li>Mix</li>\n      <li>Oven</li>\n    </ol>\n  </article>\n</main>\n<footer>© 2026</footer>\n",
    [
      [["Judul utama `Bolu` di dalam artikel", "Main title `Bolu` inside the article"], { selector: "main > article > h1", count: 1, text: "Bolu" }],
      [["Tiga bahan berpoin", "Three ingredients with bullets"], { selector: "main > article ul > li", count: 3 }],
      [["Dua langkah bernomor", "Two numbered steps"], { selector: "main > article ol > li", count: 2 }],
      [["`<footer>` ada setelah `<main>`", "`<footer>` comes after `<main>`"], { selector: "main ~ footer", exists: true }],
    ],
  ),

  gap(
    "html-form-05",
    [
      ["Pasangkan label dan kolom", "Pair a label with its field"],
      ["Isi atribut di label, dan atribut di kolom yang menentukan nama datanya saat dikirim.", "Fill in the attribute on the label, and the attribute on the field that names the data when it is sent."],
      ["Label memakai kata Inggris untuk \"untuk\". Nama datanya memakai kata Inggris untuk \"nama\".", "The label says who it is meant \"for\". The data needs a \"name\"."],
      ["`for` harus sama dengan `id`. Tanpa `name`, isi kolomnya tidak dikirim.", "`for` must match the `id`. Without a `name`, the field is not sent."],
    ],
    ['<label [[0]]="buyer">Nama</label>\n<input id="buyer" [[1]]="buyer" type="text" />', '<label [[0]]="buyer">Name</label>\n<input id="buyer" [[1]]="buyer" type="text" />'],
    [["for"], ["name"]],
  ),
  ask(
    "html-form-06",
    ["Data yang tidak terkirim", "Data that is not sent"],
    ["Setelah form dikirim, alamatnya `terima.html?buyer=Budi`. Jumlahnya tidak ada, padahal sudah diisi. Kolomnya `<input id=\"amount\" type=\"number\">`. Apa yang kurang?", "After sending, the address is `thanks.html?buyer=Budi`. The amount is missing, although it was filled in. The field is `<input id=\"amount\" type=\"number\">`. What is missing?"],
    ["`id` dipakai di halaman. Yang dipakai saat mengirim adalah atribut lain.", "`id` is used on the page. Sending uses another attribute."],
    [
      [["`name=\"amount\"`", "`name=\"amount\"`"], ["Browser hanya mengirim kolom yang punya `name`.", "The browser only sends fields with a `name`."]],
      [["`value=\"0\"`", "`value=\"0\"`"], ["Itu isi awal. Kolomnya tetap tidak dikirim tanpa `name`.", "That is a starting value. Without a `name` it still is not sent."]],
      [["`method=\"post\"` di form", "`method=\"post\"` on the form"], ["Cara mengirimnya tidak menentukan kolom mana yang ikut.", "The method does not decide which fields are included."]],
      [["`<label>`", "`<label>`"], ["Label penting untuk orang, tapi tidak memengaruhi pengiriman.", "A label matters to people but does not affect sending."]],
    ],
  ),
  build(
    "html-form-07",
    [
      ["Form pesanan pertama", "The first order form"],
      ["Bungkus semuanya dengan `<form>`. Hubungkan kedua label ke kolomnya, beri kolom `name` yang sama dengan `id`-nya, dan jadikan tombolnya `submit`.", "Wrap everything in a `<form>`. Connect both labels to their fields, give each field a `name` equal to its `id`, and make the button `submit`."],
      ["Label memakai `for`. Tombol memakai `type`.", "Labels use `for`. The button uses `type`."],
      ["Sekarang menekan label memindahkan kursor ke kolomnya, dan kedua isian ikut terkirim.", "Now pressing a label moves the cursor into its field, and both values are sent."],
    ],
    '<label>Email</label>\n<input id="email" />\n\n<label>Item</label>\n<input id="item" />\n\n<button type="button">OK</button>\n',
    '<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" />\n\n  <label for="item">Item</label>\n  <input id="item" name="item" />\n\n  <button type="submit">OK</button>\n</form>\n',
    [
      [["Label Email terhubung", "The Email label is connected"], { selector: 'form label[for="email"]', exists: true }],
      [["Label Item terhubung", "The Item label is connected"], { selector: 'form label[for="item"]', exists: true }],
      [["Kedua kolom punya `name`", "Both fields have a `name`"], { selector: 'form input#email[name="email"], form input#item[name="item"]', count: 2 }],
      [["Tombolnya mengirim form", "The button sends the form"], { selector: 'form button[type="submit"]', exists: true }],
    ],
  ),

  ask(
    "html-input-05",
    ["Kolom nomor WhatsApp", "The WhatsApp field"],
    ["`type` mana yang tepat untuk nomor `081234567890`?", "Which `type` suits the number `081234567890`?"],
    ["Apakah nomor telepon pernah dijumlahkan? Perhatikan juga angka 0 di depannya.", "Do you ever add up phone numbers? Notice the 0 at the start, too."],
    [
      [["`tel`", "`tel`"], ["Keyboard angka muncul di HP, dan angka 0 di depan tidak hilang.", "Phones show a number pad, and the leading 0 is kept."]],
      [["`number`", "`number`"], ["Untuk jumlah yang bisa dihitung. Angka 0 di depan bisa hilang.", "That is for amounts you can count. The leading 0 may be lost."]],
      [["`text`", "`text`"], ["Bisa, tapi HP menampilkan keyboard huruf.", "It works, but phones show the letter keyboard."]],
      [["`phone`", "`phone`"], ["Tidak ada `type` itu, jadi dianggap `text`.", "There is no such type, so it counts as `text`."]],
    ],
  ),
  gap(
    "html-input-06",
    [
      ["Jenis untuk setiap data", "A type for each piece of data"],
      ["Isi `type` untuk alamat email, tanggal pengambilan, jumlah donat, dan password.", "Fill in the `type` for an email address, a pick-up date, a number of donuts and a password."],
      ["Semuanya kata Inggris biasa: email, tanggal, angka, dan password.", "They are all ordinary words for what the field holds."],
      ["Jenis yang tepat memberi keyboard, pemilih, dan pemeriksaan yang sesuai, tanpa kode tambahan.", "The right type gives a fitting keyboard, picker and check, with no extra code."],
    ],
    '<input name="email" type="[[0]]" />\n<input name="day" type="[[1]]" />\n<input name="amount" type="[[2]]" min="1" />\n<input name="secret" type="[[3]]" />',
    [["email"], ["date"], ["number"], ["password"]],
  ),
  build(
    "html-input-07",
    [
      ["Kolom yang pintar", "Smarter fields"],
      ["Atur ketiga kolom: `email` berjenis email, `amount` berupa angka dari 1 sampai 50, dan `day` berupa tanggal.", "Set up the three fields: `email` is an email, `amount` a number from 1 to 50, and `day` a date."],
      ["Batas angka memakai `min` dan `max`.", "Number limits use `min` and `max`."],
      ["Tanggal selalu dikirim sebagai `2026-12-24`, apa pun tampilannya di layar.", "A date is always sent as `2026-12-24`, whatever the screen shows."],
    ],
    '<form>\n  <label>Email <input name="email" /></label>\n  <label>Item <input name="amount" /></label>\n  <label>Info <input name="day" /></label>\n</form>\n',
    '<form>\n  <label>Email <input name="email" type="email" /></label>\n  <label>Item <input name="amount" type="number" min="1" max="50" /></label>\n  <label>Info <input name="day" type="date" /></label>\n</form>\n',
    [
      [["`email` berjenis email", "`email` is an email"], { selector: 'input[name="email"]', attr: { type: "email" } }],
      [["`amount` berupa angka", "`amount` is a number"], { selector: 'input[name="amount"]', attr: { type: "number" } }],
      [["`amount` dibatasi 1 sampai 50", "`amount` is limited to 1 to 50"], { selector: 'input[name="amount"]', attr: { min: "1", max: "50" } }],
      [["`day` berupa tanggal", "`day` is a date"], { selector: 'input[name="day"]', attr: { type: "date" } }],
    ],
  ),

  ask(
    "html-pilihan-05",
    ["Dua radio terpilih bersamaan", "Two radios chosen at once"],
    ["Pembeli bisa memilih ukuran Kecil **dan** Besar sekaligus. Kodenya `name=\"small\"` dan `name=\"large\"`. Apa solusinya?", "Customers can choose Small **and** Large together. The code says `name=\"small\"` and `name=\"large\"`. What is the fix?"],
    ["Browser mengelompokkan radio dari satu atribut.", "The browser groups radios by one attribute."],
    [
      [["Samakan `name`-nya, bedakan `value`-nya", "Same `name`, different `value`"], ["`name` yang sama menjadikannya satu kelompok, `value` memberi tahu mana yang dipilih.", "The same `name` makes one group, the `value` says which was chosen."]],
      [["Ganti menjadi checkbox", "Change them to checkboxes"], ["Checkbox memang untuk memilih beberapa.", "Checkboxes are exactly for choosing several."]],
      [["Samakan `id`-nya", "Give them the same `id`"], ["`id` tidak boleh sama, dan tidak mengelompokkan radio.", "An `id` must be unique, and it does not group radios."]],
      [["Bungkus dengan `<div>`", "Wrap them in a `<div>`"], ["Pembungkus tidak mengubah kelompoknya.", "A wrapper does not change the group."]],
    ],
  ),
  gap(
    "html-pilihan-06",
    [
      ["Kelompok pilihan", "A group of choices"],
      ["Isi elemen pembungkus kelompok, elemen judulnya, dan `type` yang membolehkan memilih beberapa topping.", "Fill in the element that wraps the group, the element for its title and the `type` that allows several toppings."],
      ["Pembungkusnya gabungan \"field\" dan \"set\". Judulnya sama dengan kata Inggris untuk keterangan peta.", "The wrapper joins \"field\" and \"set\". Its title shares its name with the key of a map."],
      ["`<legend>` dibacakan bersama setiap pilihan, jadi orang tahu ini tentang topping.", "`<legend>` is read out with each choice, so people know it is about toppings."],
    ],
    ['<[[0]]>\n  <[[1]]>Topping</legend>\n  <label><input type="[[2]]" name="topping" value="cheese" /> Keju</label>\n  <label><input type="checkbox" name="topping" value="nuts" /> Kacang</label>\n</fieldset>', '<[[0]]>\n  <[[1]]>Toppings</legend>\n  <label><input type="[[2]]" name="topping" value="cheese" /> Cheese</label>\n  <label><input type="checkbox" name="topping" value="nuts" /> Nuts</label>\n</fieldset>'],
    [["fieldset"], ["legend"], ["checkbox"]],
  ),
  build(
    "html-pilihan-07",
    [
      ["Rasa dan catatan", "Flavour and note"],
      ["Buat `<select name=\"flavour\">` dengan tiga pilihan: pilihan pertama bernilai kosong, lalu `sugar`, lalu `choco`. Di bawahnya buat `<textarea name=\"note\">` setinggi 3 baris.", "Make a `<select name=\"flavour\">` with three options: the first has an empty value, then `sugar`, then `choco`. Below it, make a `<textarea name=\"note\">` that is 3 rows tall."],
      ["Setiap pilihan adalah `<option value=\"...\">`. Tinggi textarea memakai `rows`.", "Each choice is an `<option value=\"...\">`. A textarea's height uses `rows`."],
      ["Pilihan pertama yang bernilai kosong membuat `required` bisa memaksa orang memilih.", "An empty first value lets `required` make people choose something."],
    ],
    "<form>\n\n</form>\n",
    '<form>\n  <select name="flavour">\n    <option value="">...</option>\n    <option value="sugar">Sugar</option>\n    <option value="choco">Choco</option>\n  </select>\n  <textarea name="note" rows="3"></textarea>\n</form>\n',
    [
      [["Ada tiga pilihan rasa", "There are three flavour options"], { selector: 'select[name="flavour"] > option', count: 3 }],
      [["Pilihan pertama bernilai kosong", "The first option has an empty value"], { selector: 'select[name="flavour"] > option:first-child', attr: { value: "" } }],
      [["Ada pilihan `sugar` dan `choco`", "There are `sugar` and `choco` options"], { selector: 'option[value="sugar"], option[value="choco"]', count: 2 }],
      [["Catatan setinggi 3 baris", "The note is 3 rows tall"], { selector: 'textarea[name="note"]', attr: { rows: "3" } }],
    ],
  ),

  ask(
    "html-validasi-05",
    ["Apakah validasi HTML cukup?", "Is HTML validation enough?"],
    ["Form Rani memakai `max=\"50\"`. Seseorang tetap berhasil memesan 9.999 donat. Bagaimana bisa?", "Rani's form uses `max=\"50\"`. Someone still orders 9,999 donuts. How?"],
    ["Siapa yang menguasai halaman setelah sampai di browser?", "Who controls the page once it has reached the browser?"],
    [
      [["Ia menghapus `max` lewat DevTools", "They removed `max` in DevTools"], ["Siapa pun bisa mengubah halaman di browsernya sendiri. Karena itu server harus memeriksa ulang.", "Anyone can change a page in their own browser. That is why the server must check again."]],
      [["`max` hanya bekerja di HP", "`max` only works on phones"], ["`max` bekerja di semua browser.", "`max` works in every browser."]],
      [["`max` hanya untuk tanggal", "`max` is only for dates"], ["`max` berlaku untuk angka dan tanggal.", "`max` applies to numbers and dates."]],
      [["Browser mengabaikan angka besar", "Browsers ignore large numbers"], ["Angka di atas batas justru ditolak.", "A number above the limit is rejected."]],
    ],
  ),
  gap(
    "html-validasi-06",
    [
      ["Aturan untuk nama dan nomor", "Rules for a name and a number"],
      ["Isi atribut yang mewajibkan nama, atribut untuk pola nomor, dan berapa kali angka diulang supaya totalnya 10 sampai 13 angka.", "Fill in the attribute that makes the name required, the attribute for the number's pattern, and how often a digit repeats so the total is 10 to 13 digits."],
      ["`08` sudah dua angka. Kurangi dari 10 dan 13. Tulis di kurung kurawal, dipisah koma tanpa spasi.", "`08` is already two digits. Subtract it from 10 and 13. Write it in curly brackets, with a comma and no space."],
      ["Dua angka awal ditambah 8 sampai 11 menjadi 10 sampai 13.", "Two starting digits plus 8 to 11 makes 10 to 13."],
    ],
    '<input name="buyer" [[0]] />\n<input name="phone" type="tel" [[1]]="08[0-9][[2]]" />',
    [["required"], ["pattern"], ["{8,11}"]],
  ),
  build(
    "html-validasi-07",
    [
      ["Form yang menolak isian salah", "A form that rejects wrong input"],
      ["Wajibkan kedua kolom. `buyer` minimal 3 huruf. `amount` hanya boleh 1 sampai 50.", "Make both fields required. `buyer` needs at least 3 characters. `amount` may only be 1 to 50."],
      ["Panjang teks memakai `minlength`, batas angka memakai `min` dan `max`.", "Text length uses `minlength`, number limits use `min` and `max`."],
      ["Browser memeriksa semuanya sebelum mengirim, dan menunjuk kolom pertama yang salah.", "The browser checks everything before sending and points at the first wrong field."],
    ],
    '<form>\n  <label>Email <input name="buyer" /></label>\n  <label>Item <input name="amount" type="number" /></label>\n  <button type="submit">OK</button>\n</form>\n',
    '<form>\n  <label>Email <input name="buyer" required minlength="3" /></label>\n  <label>Item <input name="amount" type="number" required min="1" max="50" /></label>\n  <button type="submit">OK</button>\n</form>\n',
    [
      [["Kedua kolom wajib diisi", "Both fields are required"], { selector: "input[required]", count: 2 }],
      [["`buyer` minimal 3 huruf", "`buyer` has at least 3 characters"], { selector: 'input[name="buyer"]', attr: { minlength: "3" } }],
      [["`amount` minimal 1", "`amount` is at least 1"], { selector: 'input[name="amount"]', attr: { min: "1" } }],
      [["`amount` maksimal 50", "`amount` is at most 50"], { selector: 'input[name="amount"]', attr: { max: "50" } }],
    ],
  ),

  ask(
    "html-head-05",
    ["Tombol yang tidak ditemukan", "The button that was not found"],
    ["`<script src=\"script.js\">` ada di `<head>`. Isinya mencari sebuah tombol, tapi hasilnya `null`. Tombolnya ada di `<body>`. Kenapa?", "`<script src=\"script.js\">` is in `<head>`. It looks for a button but gets `null`. The button is in `<body>`. Why?"],
    ["Browser membaca HTML dari atas ke bawah.", "The browser reads HTML from top to bottom."],
    [
      [["Skrip berjalan sebelum `<body>` dibaca. Tambahkan `defer`", "The script runs before `<body>` is read. Add `defer`"], ["`defer` menunggu sampai seluruh HTML selesai dibaca.", "`defer` waits until all the HTML is read."]],
      [["Skrip tidak boleh di `<head>`", "Scripts may not be in `<head>`"], ["Boleh, asalkan memakai `defer`.", "They may, as long as they use `defer`."]],
      [["Tombolnya butuh `name`", "The button needs a `name`"], ["`name` dipakai saat form dikirim, bukan untuk ditemukan.", "`name` is for sending forms, not for being found."]],
      [["Harus ditulis `rel=\"script\"`", "It needs `rel=\"script\"`"], ["`rel` dipakai di `<link>`, misalnya untuk CSS.", "`rel` is for `<link>`, for example with CSS."]],
    ],
  ),
  gap(
    "html-head-06",
    [
      ["Hubungkan CSS dan JavaScript", "Connect CSS and JavaScript"],
      ["Isi elemen dan nilai `rel` untuk CSS, lalu atribut supaya skrip menunggu HTML selesai dibaca.", "Fill in the element and the `rel` value for CSS, then the attribute that makes the script wait until the HTML is read."],
      ["`rel` memberi tahu hubungannya: \"lembar gaya\" dalam bahasa Inggris, tanpa spasi. Yang ketiga berarti \"menunda\".", "`rel` states the relationship: style plus sheet, as one word. The third is a verb meaning to put off."],
      ["Satu `style.css` dan satu `script.js` dipakai semua halaman, jadi perubahan cukup dilakukan sekali.", "All pages share one `style.css` and one `script.js`, so you change things once."],
    ],
    '<[[0]] rel="[[1]]" href="style.css" />\n<script src="script.js" [[2]]></script>',
    [["link"], ["stylesheet"], ["defer"]],
  ),
  build(
    "html-head-07",
    [
      ["Head untuk halaman di dalam folder", "The head of a page in a folder"],
      ["File ini adalah `halaman/menu.html`. Hubungkan `style.css` dan `script.js` yang ada di folder utama. Skripnya harus menunggu. Judul tab-nya `Menu Rani`.", "This file is `halaman/menu.html` (in the pages folder). Connect the `style.css` and `script.js` in the main folder. The script must wait. The tab title is `Menu Rani`."],
      ["Dari folder `halaman`, kamu harus keluar satu folder dulu.", "From the `halaman` folder you must go out one folder first."],
      ["Path dihitung dari letak HTML-nya, juga untuk CSS dan JavaScript.", "Paths count from where the HTML file is, for CSS and JavaScript too."],
    ],
    '<title>Document</title>\n<link href="style.css" />\n<script src="script.js"></script>\n',
    '<title>Menu Rani</title>\n<link rel="stylesheet" href="../style.css" />\n<script src="../script.js" defer></script>\n',
    [
      [["Judul tab `Menu Rani`", "Tab title `Menu Rani`"], { selector: "title", text: "Menu Rani" }],
      [["CSS terhubung sebagai stylesheet", "CSS is connected as a stylesheet"], { selector: 'link[rel="stylesheet"]', attr: { href: "../style.css" } }],
      [["Skrip dari folder utama", "The script comes from the main folder"], { selector: 'script[src="../script.js"]', exists: true }],
      [["Skrip memakai `defer`", "The script uses `defer`"], { selector: "script[src][defer]", exists: true }],
    ],
  ),

  ask(
    "html-seo-05",
    ["Kartu tanpa gambar", "A card without a picture"],
    ["Link web Rani dibagikan di WhatsApp. Judulnya muncul, gambarnya tidak. Kodenya `<meta property=\"og:image\" content=\"gambar/kartu.jpg\">`. Apa yang salah?", "The link to Rani's site is shared on WhatsApp. The title shows, the picture does not. The code is `<meta property=\"og:image\" content=\"images/card.jpg\">`. What is wrong?"],
    ["Yang mengambil gambarnya adalah server WhatsApp, bukan browsermu.", "WhatsApp's server fetches the picture, not your browser."],
    [
      [["Alamatnya harus lengkap, dengan `https://`", "It needs a full address with `https://`"], ["Server WhatsApp tidak tahu letak folder Rani.", "WhatsApp's server does not know where Rani's folder is."]],
      [["Harus memakai `name`, bukan `property`", "It should use `name`, not `property`"], ["Open Graph memang memakai `property`.", "Open Graph does use `property`."]],
      [["Gambarnya harus PNG", "The picture must be a PNG"], ["JPG bisa dipakai.", "A JPG works."]],
      [["Halamannya butuh `<img>` yang sama", "The page needs the same `<img>`"], ["Kartu hanya membaca tag `og:`.", "The card only reads the `og:` tags."]],
    ],
  ),
  gap(
    "html-seo-06",
    [
      ["Deskripsi dan judul kartu", "Description and card title"],
      ["Isi nama untuk deskripsi pencarian, dan atribut yang dipakai Open Graph.", "Fill in the name for the search description and the attribute that Open Graph uses."],
      ["Deskripsi ditulis dalam bahasa Inggris. Open Graph tidak memakai `name`.", "The first is simply the word for a short explanation. Open Graph does not use `name`."],
      ["Google membaca `description`, sedangkan WhatsApp membaca `og:title`.", "Google reads `description`, while WhatsApp reads `og:title`."],
    ],
    ['<meta name="[[0]]" content="Donat hangat di Bandung." />\n<meta [[1]]="og:title" content="Toko Kue Rani" />', '<meta name="[[0]]" content="Warm donuts in Bandung." />\n<meta [[1]]="og:title" content="Rani\'s Cake Shop" />'],
    [["description"], ["property"]],
  ),
  build(
    "html-seo-07",
    [
      ["Siap dibagikan", "Ready to share"],
      ["Tambahkan `description` berisi `Nastar Bandung`, `og:title` berisi `Toko Rani`, dan `og:image` berisi `https://tokorani.id/kartu.jpg`.", "Add a `description` saying `Nastar Bandung`, an `og:title` saying `Toko Rani` and an `og:image` with `https://tokorani.id/kartu.jpg`."],
      ["Semuanya `<meta>` dengan `content`. Yang pertama memakai `name`, dua lainnya `property`.", "They are all `<meta>` with `content`. The first uses `name`, the other two `property`."],
      ["Yang dibaca Google dan WhatsApp berbeda, jadi keduanya ditulis.", "Google and WhatsApp read different tags, so you write both."],
    ],
    "<title>Toko Rani</title>\n\n",
    '<title>Toko Rani</title>\n<meta name="description" content="Nastar Bandung" />\n<meta property="og:title" content="Toko Rani" />\n<meta property="og:image" content="https://tokorani.id/kartu.jpg" />\n',
    [
      [["Ada deskripsi untuk pencarian", "There is a description for search"], { selector: 'meta[name="description"]', attr: { content: "Nastar Bandung" } }],
      [["Judul kartunya `Toko Rani`", "The card's title is `Toko Rani`"], { selector: 'meta[property="og:title"]', attr: { content: "Toko Rani" } }],
      [["Gambar kartu memakai alamat lengkap", "The card's picture uses a full address"], { selector: 'meta[property="og:image"]', attr: { content: "https://tokorani.id/kartu.jpg" } }],
    ],
  ),
];
