import { ask, build, gap, order } from "@/lib/exercise-pack";

/** Modules 1 and 2: first page, structure, tags and text. */
export const dasar = [
  ask(
    "html-pengenalan-05",
    ["Tugas HTML", "What HTML does"],
    ["Rani menulis `<button>Pesan</button>`. Tombolnya muncul, tapi tidak terjadi apa-apa saat ditekan. Kenapa?", "Rani writes `<button>Order</button>`. The button shows, but nothing happens when it is pressed. Why?"],
    ["Ingat pembagian tugas: HTML memberi tahu browser apa itu, bukan apa yang harus dilakukan.", "Remember who does what: HTML says what something is, not what it should do."],
    [
      [["HTML hanya memberi arti. Aksinya ditulis dengan JavaScript", "HTML only gives meaning. Actions are written in JavaScript"], ["HTML bilang \"ini tombol\". Yang membuatnya bekerja adalah JavaScript.", "HTML says \"this is a button\". JavaScript makes it work."]],
      [["File-nya belum disimpan", "The file was not saved"], ["Kalau belum disimpan, tombolnya tidak akan muncul sama sekali.", "Then the button would not show at all."]],
      [["Tag penutupnya salah", "The closing tag is wrong"], ["`</button>` sudah benar. Tombolnya juga tampil normal.", "`</button>` is correct, and the button shows normally."]],
      [["Browsernya terlalu lama", "The browser is too old"], ["Semua browser mengenal `<button>`, dan hasilnya akan sama.", "Every browser knows `<button>`, with the same result."]],
    ],
  ),
  order(
    "html-pengenalan-06",
    [
      ["Dari folder sampai tampil", "From folder to browser"],
      ["Urutkan langkah membuat halaman pertama di laptop.", "Put the steps for making your first page in order."],
      ["Kamu butuh tempat dulu, lalu file, lalu isi. Browser hanya membaca yang sudah disimpan.", "First a place, then a file, then its content. The browser only reads what is saved."],
      ["File harus disimpan sebelum dibuka, karena browser membaca file di laptop, bukan tulisan di VS Code.", "Save before you open it, because the browser reads the file on your laptop, not the text in VS Code."],
    ],
    ["Buat folder proyek", "Buat file `index.html` di dalamnya", "Ketik kode HTML-nya", "Simpan file", "Buka `index.html` di browser"],
    ["Create a project folder", "Create the file `index.html` inside it", "Type the HTML code", "Save the file", "Open `index.html` in the browser"],
  ),
  build(
    "html-pengenalan-07",
    [
      ["Halaman pertama Rani", "Rani's first page"],
      ["Ubah tulisan polos ini menjadi halaman: `Toko Rani` jadi judul utama, `Nastar` jadi paragraf, dan `Info` jadi tombol.", "Turn this plain text into a page: make `Toko Rani` the main title, `Nastar` a paragraph and `Info` a button."],
      ["Bungkus setiap baris dengan tag pembuka dan penutup. Judul utama memakai `h1`, paragraf memakai `p`.", "Wrap each line in an opening and a closing tag. The main title uses `h1`, a paragraph uses `p`."],
      ["Isi tulisannya tetap sama. Yang berubah adalah artinya bagi browser.", "The words stay the same. What changes is their meaning to the browser."],
    ],
    "Toko Rani\nNastar\nInfo\n",
    "<h1>Toko Rani</h1>\n<p>Nastar</p>\n<button>Info</button>\n",
    [
      [["Judul utama `Toko Rani`", "Main title `Toko Rani`"], { selector: "h1", text: "Toko Rani" }],
      [["Paragraf `Nastar`", "Paragraph `Nastar`"], { selector: "p", text: "Nastar" }],
      [["Tombol `Info`", "Button `Info`"], { selector: "button", text: "Info" }],
    ],
  ),

  order(
    "html-struktur-05",
    [
      ["Susun kerangkanya", "Build the skeleton"],
      ["Urutkan kerangka HTML ini dari atas ke bawah.", "Put this HTML skeleton in order from top to bottom."],
      ["Jenis dokumen paling atas. `<head>` selesai dulu, baru `<body>`.", "The document type comes first. `<head>` ends before `<body>` begins."],
      ["Setiap yang dibuka terakhir ditutup lebih dulu, seperti kotak di dalam kotak.", "What opens last closes first, like boxes inside boxes."],
    ],
    ["<!doctype html>", '<html lang="id">', "<head>", "  <title>Toko Rani</title>", "</head>", "<body>", "  <h1>Toko Rani</h1>", "</body>", "</html>"],
    ["<!doctype html>", '<html lang="en">', "<head>", "  <title>Rani's Shop</title>", "</head>", "<body>", "  <h1>Rani's Shop</h1>", "</body>", "</html>"],
  ),
  ask(
    "html-struktur-06",
    ["Judul tab yang hilang", "The missing tab title"],
    ["Tab browser menampilkan `index.html`, bukan `Toko Rani`. `<h1>Toko Rani</h1>` sudah ada. Apa yang kurang?", "The browser tab says `index.html` instead of `Rani's Shop`. `<h1>Rani's Shop</h1>` is there. What is missing?"],
    ["Tulisan di tab bukan bagian dari halaman, jadi letaknya bukan di `<body>`.", "The tab's text is not part of the page, so it does not belong in `<body>`."],
    [
      [["`<title>` di dalam `<head>`", "`<title>` inside `<head>`"], ["`<title>` untuk tab dan hasil pencarian, `<h1>` untuk isi halaman.", "`<title>` is for the tab and search results, `<h1>` for the page itself."]],
      [["`<h1>` harus dipindah ke `<head>`", "`<h1>` must move to `<head>`"], ["`<h1>` adalah isi halaman, jadi tempatnya tetap di `<body>`.", "`<h1>` is page content, so it stays in `<body>`."]],
      [["Nama file harus `toko-rani.html`", "The file must be named `rani-shop.html`"], ["Tab hanya menampilkan nama file kalau tidak ada judul.", "The tab only shows the file name when there is no title."]],
      [["`<meta charset>` belum ditulis", "`<meta charset>` is missing"], ["Itu mengatur pembacaan huruf, bukan judul tab.", "That controls how letters are read, not the tab title."]],
    ],
  ),
  build(
    "html-struktur-07",
    [
      ["Lengkapi bagian head", "Complete the head"],
      ["Tambahkan tiga hal: `<meta>` dengan `charset` berisi `utf-8`, `<meta>` untuk `viewport` berisi `width=device-width, initial-scale=1`, dan `<title>` berisi `Toko Rani`.", "Add three things: a `<meta>` whose `charset` is `utf-8`, a `<meta>` for `viewport` with `width=device-width, initial-scale=1`, and a `<title>` saying `Toko Rani`."],
      ["`viewport` memakai dua atribut: `name` dan `content`. `<meta>` tidak punya tag penutup.", "`viewport` uses two attributes: `name` and `content`. `<meta>` has no closing tag."],
      ["Tanpa `viewport`, HP menampilkan halaman seperti di laptop yang diperkecil.", "Without `viewport`, a phone shows the page like a shrunken laptop screen."],
    ],
    "<!doctype html>\n<html>\n<head>\n\n</head>\n<body>\n  <h1>Toko Rani</h1>\n</body>\n</html>\n",
    '<!doctype html>\n<html>\n<head>\n  <meta charset="utf-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1" />\n  <title>Toko Rani</title>\n</head>\n<body>\n  <h1>Toko Rani</h1>\n</body>\n</html>\n',
    [
      [["`charset` berisi `utf-8`", "`charset` is `utf-8`"], { selector: 'meta[charset="utf-8" i]', exists: true }],
      [["`viewport` mengikuti lebar layar", "`viewport` follows the screen width"], { selector: 'meta[name="viewport"]', attr: { content: "width=device-width, initial-scale=1" } }],
      [["Judul tab `Toko Rani`", "Tab title `Toko Rani`"], { selector: "title", text: "Toko Rani" }],
    ],
  ),

  gap(
    "html-atribut-05",
    [
      ["Isi bagian link", "Fill in the link"],
      ["Lengkapi link ke `https://contoh.com`. Isi nama elemen, nama atribut, dan tag penutupnya.", "Complete the link to `https://example.com`. Fill in the element name, the attribute name and the closing tag."],
      ["Elemen link hanya satu huruf. Atributnya singkatan dari \"hypertext reference\".", "The link element is a single letter. Its attribute is short for \"hypertext reference\"."],
      ["Tag pembuka berisi nama dan atribut. Tag penutup hanya berisi nama, dengan garis miring di depannya.", "The opening tag holds the name and attributes. The closing tag holds only the name, after a slash."],
    ],
    ['<[[0]] [[1]]="https://contoh.com">Buka contoh</[[2]]>', '<[[0]] [[1]]="https://example.com">Open the example</[[2]]>'],
    [["a"], ["href"], ["a"]],
  ),
  ask(
    "html-atribut-06",
    ["Urutan menutup tag", "Closing in the right order"],
    ["Mana yang ditulis dengan urutan yang benar?", "Which one is closed in the right order?"],
    ["Yang dibuka terakhir harus ditutup lebih dulu.", "What was opened last must be closed first."],
    [
      [["`<p>Kue <strong>segar</strong></p>`", "`<p>Fresh <strong>cake</strong></p>`"], ["`<strong>` dibuka di dalam `<p>`, jadi ditutup di dalam `<p>` juga.", "`<strong>` opens inside `<p>`, so it closes inside `<p>` too."]],
      [["`<p>Kue <strong>segar</p></strong>`", "`<p>Fresh <strong>cake</p></strong>`"], ["`<p>` ditutup saat `<strong>` masih terbuka.", "`<p>` closes while `<strong>` is still open."]],
      [["`<p>Kue <strong>segar<strong></p>`", "`<p>Fresh <strong>cake<strong></p>`"], ["Garis miringnya hilang, jadi `<strong>` dibuka dua kali.", "The slash is missing, so `<strong>` opens twice."]],
      [["`<p>Kue <strong>segar</strong>`", "`<p>Fresh <strong>cake</strong>`"], ["`<p>` belum ditutup.", "`<p>` is never closed."]],
    ],
  ),
  build(
    "html-atribut-07",
    [
      ["Link yang rusak", "A broken link"],
      ["Link ini punya tiga kesalahan. Perbaiki supaya mengarah ke `https://github.com` dan `title`-nya berisi `Info GitHub`.", "This link has three mistakes. Fix it so it goes to `https://github.com` and its `title` says `Info GitHub`."],
      ["Periksa ejaan atributnya, tanda kutipnya, dan tag penutupnya.", "Check the attribute's spelling, the quotation marks and the closing tag."],
      ["Tanpa tanda kutip, nilai atribut berhenti di spasi pertama. Jadi `title=Info GitHub` hanya terbaca `Info`.", "Without quotation marks, a value ends at the first space, so `title=Info GitHub` is read as just `Info`."],
    ],
    '<a hreff="https://github.com" title=Info GitHub>GitHub<a>\n',
    '<a href="https://github.com" title="Info GitHub">GitHub</a>\n',
    [
      [["Link mengarah ke `https://github.com`", "The link goes to `https://github.com`"], { selector: "a", attr: { href: "https://github.com" } }],
      [["`title` berisi `Info GitHub`", "`title` says `Info GitHub`"], { selector: "a", attr: { title: "Info GitHub" } }],
      [["Hanya ada satu link, dan sudah ditutup", "There is only one link, and it is closed"], { selector: "a", count: 1 }],
    ],
  ),

  ask(
    "html-komentar-05",
    ["Rahasia di komentar", "A secret in a comment"],
    ["Rani menulis `<!-- password admin: donat123 -->` di HTML-nya. Komentar tidak tampil di halaman. Apakah aman?", "Rani writes `<!-- admin password: donut123 -->` in her HTML. Comments do not show on the page. Is it safe?"],
    ["Ingat apa yang dikirim server ke browser, dan apa yang terlihat di DevTools.", "Think about what the server sends to the browser, and what DevTools shows."],
    [
      [["Tidak, siapa pun bisa membacanya lewat DevTools", "No, anyone can read it in DevTools"], ["Komentar tetap ikut terkirim. Hanya tidak ditampilkan.", "Comments are still sent. They are just not displayed."]],
      [["Aman, browser menghapus komentar", "Yes, the browser deletes comments"], ["Browser menyimpannya, dan DevTools memperlihatkannya.", "The browser keeps them, and DevTools shows them."]],
      [["Aman, asalkan halamannya online", "Yes, as long as the page is online"], ["Online justru membuatnya bisa dibaca semua orang.", "Being online means everyone can read it."]],
      [["Aman kalau ditulis di `<head>`", "Yes, if it is written in `<head>`"], ["Letaknya tidak berpengaruh. Seluruh file dikirim.", "The place does not matter. The whole file is sent."]],
    ],
  ),
  gap(
    "html-komentar-06",
    [
      ["Tulis komentarnya", "Write the comment"],
      ["Isi tanda pembuka dan penutup komentar HTML.", "Fill in the marks that open and close an HTML comment."],
      ["Pembukanya memakai tanda seru, penutupnya tidak. Keduanya punya dua garis.", "The opening uses an exclamation mark, the closing does not. Both have two dashes."],
      ["Semua di antara `<!--` dan `-->` diabaikan browser, juga kalau isinya beberapa baris.", "The browser ignores everything between `<!--` and `-->`, even across several lines."],
    ],
    ["[[0]] Daftar menu, ubah setiap Senin [[1]]\n<h2>Menu</h2>", "[[0]] Menu list, update every Monday [[1]]\n<h2>Menu</h2>"],
    [["<!--"], ["-->"]],
  ),
  build(
    "html-komentar-07",
    [
      ["Sembunyikan sementara", "Hide it for now"],
      ["Nastar sedang habis. Jadikan baris `Nastar` komentar, tanpa menghapusnya. Baris lain harus tetap tampil.", "Nastar is sold out. Turn the `Nastar` line into a comment without deleting it. The other lines must still show."],
      ["Taruh tanda pembuka di depan `<p>` dan tanda penutup setelah `</p>` di baris itu saja.", "Put the opening mark before `<p>` and the closing mark after `</p>`, on that line only."],
      ["Kode yang dijadikan komentar bisa dinyalakan lagi kapan saja, cukup dengan menghapus tandanya.", "Commented-out code can come back at any time by removing the marks."],
    ],
    '<p id="bolu">Bolu</p>\n<p id="nastar">Nastar</p>\n<p id="brownies">Brownies</p>\n',
    '<p id="bolu">Bolu</p>\n<!-- <p id="nastar">Nastar</p> -->\n<p id="brownies">Brownies</p>\n',
    [
      [["Nastar tidak tampil", "Nastar is hidden"], { selector: "#nastar", exists: false }],
      [["Bolu tetap tampil", "Bolu still shows"], { selector: "#bolu", text: "Bolu" }],
      [["Brownies tetap tampil", "Brownies still shows"], { selector: "#brownies", text: "Brownies" }],
    ],
  ),

  ask(
    "html-heading-05",
    ["Pilih tingkat judul", "Pick the title level"],
    ["Halaman Rani punya `<h1>Toko Rani</h1>` lalu `<h2>Menu</h2>`. Di bawah Menu ada bagian `Donat`. Judul apa yang tepat untuk Donat?", "Rani's page has `<h1>Rani's Shop</h1>`, then `<h2>Menu</h2>`. Under Menu there is a part called `Donuts`. Which title fits Donuts?"],
    ["Donat adalah bagian dari Menu, jadi satu tingkat di bawahnya.", "Donuts is part of Menu, so it goes one level below."],
    [
      [["`<h3>`", "`<h3>`"], ["Tingkatnya turun satu setiap masuk ke bagian yang lebih kecil.", "The level goes down by one for each smaller part."]],
      [["`<h2>`", "`<h2>`"], ["Itu membuat Donat setara dengan Menu, padahal ia bagian dari Menu.", "That makes Donuts equal to Menu, although it belongs inside Menu."]],
      [["`<h5>`, supaya hurufnya kecil", "`<h5>`, to make the letters small"], ["Ukuran huruf diatur dengan CSS. Tingkat judul menunjukkan susunan.", "CSS sets the size. The level shows the structure."]],
      [["`<h1>`, karena donat paling laku", "`<h1>`, because donuts sell best"], ["Satu halaman cukup punya satu judul utama.", "One main title per page is enough."]],
    ],
  ),
  gap(
    "html-heading-06",
    [
      ["Judul, paragraf, baris baru", "Title, paragraph, new line"],
      ["Isi nama elemennya: sub-judul, paragraf, dan pindah baris di dalam alamat.", "Fill in the element names: a sub-title, a paragraph and a line break inside the address."],
      ["Pindah baris adalah singkatan dari \"break\", dan tidak punya tag penutup.", "The line break is short for \"break\" and has no closing tag."],
      ["`<br />` cocok untuk alamat atau puisi. Untuk jarak antarbagian, pakai paragraf baru.", "`<br />` suits addresses and poems. For a gap between parts, start a new paragraph."],
    ],
    ["<[[0]]>Lokasi</h2>\n<[[1]]>\n  Jalan Melati 12<[[2]] />\n  Bandung\n</p>", "<[[0]]>Location</h2>\n<[[1]]>\n  12 Melati Street<[[2]] />\n  Bandung\n</p>"],
    [["h2"], ["p"], ["br"]],
  ),
  build(
    "html-heading-07",
    [
      ["Rapikan tingkat judul", "Tidy the title levels"],
      ["Susunan judulnya melompat. Jadikan `Toko Rani` judul utama, `Menu` dan `Info` tingkat dua, dan `Nastar` tingkat tiga.", "The title levels jump around. Make `Toko Rani` the main title, `Menu` and `Info` level two, and `Nastar` level three."],
      ["Ganti angkanya di tag pembuka **dan** penutup.", "Change the number in the opening **and** closing tags."],
      ["Dengan urutan yang benar, pembaca layar bisa membacakan daftar isi halamanmu.", "With the right order, a screen reader can read out your page's outline."],
    ],
    "<h3>Toko Rani</h3>\n<h1>Menu</h1>\n<h5>Nastar</h5>\n<h4>Info</h4>\n",
    "<h1>Toko Rani</h1>\n<h2>Menu</h2>\n<h3>Nastar</h3>\n<h2>Info</h2>\n",
    [
      [["Satu judul utama: `Toko Rani`", "One main title: `Toko Rani`"], { selector: "h1", count: 1, text: "Toko Rani" }],
      [["Dua judul tingkat dua", "Two level-two titles"], { selector: "h2", count: 2 }],
      [["`Nastar` ada di tingkat tiga", "`Nastar` is level three"], { selector: "h3", text: "Nastar" }],
      [["Tidak ada tingkat yang dilompati", "No level is skipped"], { selector: "h4, h5, h6", exists: false }],
    ],
  ),

  ask(
    "html-format-05",
    ["Peringatan alergi", "The allergy warning"],
    ["Rani ingin kalimat \"Mengandung kacang\" ditandai sebagai **penting**. Elemen mana yang tepat?", "Rani wants \"Contains nuts\" marked as **important**. Which element fits?"],
    ["Pilih dari artinya, bukan dari tampilannya.", "Choose by meaning, not by looks."],
    [
      [["`<strong>`", "`<strong>`"], ["`<strong>` berarti penting, dan biasanya tampil tebal.", "`<strong>` means important, and usually shows in bold."]],
      [["`<h1>`", "`<h1>`"], ["Itu judul utama halaman, bukan penanda kata penting.", "That is the page's main title, not a mark for important words."]],
      [["`<em>`", "`<em>`"], ["`<em>` untuk kata yang ditekankan saat diucapkan.", "`<em>` is for a word you stress when speaking."]],
      [["`<del>`", "`<del>`"], ["`<del>` berarti sudah dihapus. Peringatannya malah tercoret.", "`<del>` means removed. The warning would be crossed out."]],
    ],
  ),
  gap(
    "html-format-06",
    [
      ["Harga promo", "The offer price"],
      ["Harga lama harus tercoret sebagai \"dihapus\", harga baru ditandai sebagai penting, dan catatannya sebagai tulisan kecil.", "The old price should be crossed out as \"deleted\", the new one marked as important, and the note as small print."],
      ["Yang pertama singkatan dari \"deleted\". Yang ketiga adalah kata Inggris untuk kecil.", "The first is short for \"deleted\". The third is the ordinary word for little."],
      ["`<del>` memberi tahu bahwa isinya sudah tidak berlaku. Garis coret saja tidak mengatakan itu.", "`<del>` says the content no longer applies. A line through it alone does not."],
    ],
    ["<p>\n  <[[0]]>Rp6.000</del>\n  <[[1]]>Rp5.000</strong>\n</p>\n<p><[[2]]>Sampai hari Minggu</small></p>", "<p>\n  <[[0]]>6,000</del>\n  <[[1]]>5,000</strong>\n</p>\n<p><[[2]]>Until Sunday</small></p>"],
    [["del"], ["strong"], ["small"]],
  ),
  build(
    "html-format-07",
    [
      ["Tandai menunya", "Mark up the menu"],
      ["Di dalam paragraf ini: jadikan `Promo` penting, sorot `Nastar` dengan `<mark>`, dan tulis angka `2` di `m2` sebagai pangkat dengan `<sup>`.", "In this paragraph: make `Promo` important, highlight `Nastar` with `<mark>`, and write the `2` in `m2` as a power with `<sup>`."],
      ["Bungkus hanya kata yang diminta. Untuk pangkat, bungkus angka `2` saja.", "Wrap only the words you were asked for. For the power, wrap just the `2`."],
      ["`<sup>` menaikkan tulisan, `<sub>` menurunkannya, misalnya di H₂O.", "`<sup>` raises text, `<sub>` lowers it, as in H₂O."],
    ],
    "<p>Promo Nastar, 20 m2</p>\n",
    "<p><strong>Promo</strong> <mark>Nastar</mark>, 20 m<sup>2</sup></p>\n",
    [
      [["`Promo` ditandai penting", "`Promo` is marked important"], { selector: "p strong", text: "Promo" }],
      [["`Nastar` disorot", "`Nastar` is highlighted"], { selector: "p mark", text: "Nastar" }],
      [["Angka 2 menjadi pangkat", "The 2 is a power"], { selector: "p sup", text: "2" }],
      [["Kalimatnya tidak berubah", "The sentence is unchanged"], { selector: "p", text: "Promo Nastar, 20 m2" }],
    ],
  ),

  ask(
    "html-kutipan-05",
    ["Kode yang jaraknya hilang", "Code that loses its spaces"],
    ["Rani menampilkan tiga baris kode di dalam `<code>`, tapi semuanya jadi satu baris. Apa yang kurang?", "Rani shows three lines of code inside `<code>`, but they become one line. What is missing?"],
    ["HTML menggabungkan spasi dan baris baru, kecuali di dalam satu elemen tertentu.", "HTML joins spaces and new lines, except inside one particular element."],
    [
      [["`<pre>` di luar `<code>`", "`<pre>` around the `<code>`"], ["`<pre>` menjaga spasi dan baris baru persis seperti yang ditulis.", "`<pre>` keeps spaces and new lines exactly as written."]],
      [["`<blockquote>` di luar `<code>`", "`<blockquote>` around the `<code>`"], ["Itu untuk kutipan. Spasinya tetap digabung.", "That is for quotes. Spaces are still joined."]],
      [["Tiga `<code>` yang berurutan", "Three `<code>` in a row"], ["`<code>` mengalir di dalam kalimat, jadi tetap satu baris.", "`<code>` flows inside a sentence, so it stays on one line."]],
      [["Lebih banyak spasi", "More spaces"], ["Berapa pun spasinya, HTML menjadikannya satu.", "However many you add, HTML turns them into one."]],
    ],
  ),
  gap(
    "html-kutipan-06",
    [
      ["Kutipan panjang dan pendek", "Long and short quotes"],
      ["Isi elemen untuk kutipan panjang yang berdiri sendiri, dan untuk kutipan pendek di dalam kalimat.", "Fill in the element for a long quote on its own and for a short quote inside a sentence."],
      ["Yang panjang menggabungkan \"block\" dan \"quote\". Yang pendek hanya satu huruf.", "The long one joins \"block\" and \"quote\". The short one is a single letter."],
      ["`<q>` menambahkan tanda kutip sendiri, jadi jangan mengetiknya lagi.", "`<q>` adds the quotation marks itself, so do not type them again."],
    ],
    ["<[[0]]>\n  <p>Donatnya lembut dan tidak terlalu manis.</p>\n</blockquote>\n\n<p>Kata Budi, <[[1]]>pasti beli lagi</q>.</p>", "<[[0]]>\n  <p>The donuts are soft and not too sweet.</p>\n</blockquote>\n\n<p>Budi says <[[1]]>I will buy again</q>.</p>"],
    [["blockquote"], ["q"]],
  ),
  build(
    "html-kutipan-07",
    [
      ["Ulasan dengan sumber", "A review with its source"],
      ["Jadikan `Nastar 10/10` kutipan panjang yang berisi paragraf, dan tandai `Info Bandung` sebagai judul sumbernya dengan `<cite>`.", "Turn `Nastar 10/10` into a long quote holding a paragraph, and mark `Info Bandung` as the title of its source with `<cite>`."],
      ["Kutipan panjang memakai `<blockquote>`, dan `<p>`-nya tetap ada di dalamnya.", "A long quote uses `<blockquote>`, with the `<p>` still inside it."],
      ["`<cite>` untuk judul karya, seperti nama blog, buku, atau film.", "`<cite>` is for the title of a work, such as a blog, book or film."],
    ],
    "<p>Nastar 10/10</p>\n<p>Info Bandung</p>\n",
    "<blockquote>\n  <p>Nastar 10/10</p>\n</blockquote>\n<p><cite>Info Bandung</cite></p>\n",
    [
      [["Paragraf ada di dalam kutipan", "The paragraph is inside the quote"], { selector: "blockquote p", text: "Nastar 10/10" }],
      [["Sumbernya memakai `<cite>`", "The source uses `<cite>`"], { selector: "cite", text: "Info Bandung" }],
      [["Hanya ada satu kutipan", "There is only one quote"], { selector: "blockquote", count: 1 }],
    ],
  ),
];
