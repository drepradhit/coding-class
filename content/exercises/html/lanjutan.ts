import { ask, build, challenge, gap, order } from "@/lib/exercise-pack";

/** Modules 8 and 9: advanced HTML and the final project. */
export const lanjutan = [
  ask(
    "html-entity-05",
    ["Tag yang hilang dari tulisan", "The tag that vanished"],
    ["Rani menulis `<p>Pakai <strong> untuk teks penting</p>`. Kata `<strong>` tidak muncul di halaman. Kenapa?", "Rani writes `<p>Use <strong> for important text</p>`. The word `<strong>` does not show on the page. Why?"],
    ["Browser tidak tahu bahwa kali ini kamu ingin menampilkan tulisannya.", "The browser does not know that this time you want to show the text."],
    [
      [["Browser membacanya sebagai tag. Tulis `&lt;strong&gt;`", "The browser reads it as a tag. Write `&lt;strong&gt;`"], ["Entity menampilkan kurung siku sebagai tulisan biasa.", "Entities show the angle brackets as plain text."]],
      [["Harus dibungkus tanda kutip", "It needs quotation marks"], ["`\"<strong>\"` tetap dibaca sebagai tag.", "`\"<strong>\"` is still read as a tag."]],
      [["Harus ditulis huruf besar", "It must be in capitals"], ["`<STRONG>` juga dibaca sebagai tag.", "`<STRONG>` is a tag too."]],
      [["Charset-nya salah", "The charset is wrong"], ["Charset mengatur pembacaan huruf, bukan tag.", "The charset controls letters, not tags."]],
    ],
  ),
  gap(
    "html-entity-06",
    [
      ["Tulis tiga entity", "Write three entities"],
      ["Isi entity untuk tanda kurang dari, tanda lebih dari, dan tanda dan (`&`).", "Fill in the entities for the less-than sign, the greater-than sign and the ampersand (`&`)."],
      ["Singkatan dari \"less than\", \"greater than\", dan \"ampersand\". Jangan lupa `&` di depan dan `;` di belakang.", "Short for \"less than\", \"greater than\" and \"ampersand\". Do not forget the `&` in front and the `;` at the end."],
      ["Halaman menampilkan `<h1>` dan `Kopi & Donat` sebagai tulisan.", "The page shows `<h1>` and `Coffee & Donuts` as text."],
    ],
    ["<p>Judul utama: [[0]]h1[[1]]</p>\n<p>Kopi [[2]] Donat</p>", "<p>Main title: [[0]]h1[[1]]</p>\n<p>Coffee [[2]] Donuts</p>"],
    [["&lt;"], ["&gt;"], ["&amp;"]],
  ),
  build(
    "html-entity-07",
    [
      ["Tampilkan kodenya", "Show the code"],
      ["Paragraf pertama harus menampilkan tulisan `<button>`, bukan tombol. Paragraf kedua harus menampilkan `© 2026`.", "The first paragraph must show the text `<button>`, not a button. The second must show `© 2026`."],
      ["Ganti kedua kurung sikunya. Untuk hak cipta, ketik langsung atau pakai `&copy;`.", "Replace both angle brackets. For copyright, type it directly or use `&copy;`."],
      ["Menulis entity-nya di kode, menampilkan simbolnya di halaman.", "You write the entity in the code and the page shows the symbol."],
    ],
    '<p id="kode"><button></p>\n<p id="hak">(c) 2026</p>\n',
    '<p id="kode">&lt;button&gt;</p>\n<p id="hak">&copy; 2026</p>\n',
    [
      [["Tulisannya `<button>`", "The text is `<button>`"], { selector: "#kode", text: "<button>" }],
      [["Tidak ada tombol sungguhan", "There is no real button"], { selector: "button", exists: false }],
      [["Hak ciptanya `© 2026`", "The copyright is `© 2026`"], { selector: "#hak", text: "© 2026" }],
    ],
  ),

  ask(
    "html-a11y-05",
    ["Tombol dari div", "A button made from a div"],
    ["`<div onclick=\"...\">Pesan</div>` bekerja dengan mouse. Apa masalahnya bagi pengguna keyboard?", "`<div onclick=\"...\">Order</div>` works with a mouse. What is the problem for keyboard users?"],
    ["Coba bayangkan menekan `Tab`. Elemen apa saja yang bisa dicapai?", "Imagine pressing `Tab`. Which elements can be reached?"],
    [
      [["`Tab` tidak bisa mencapainya. Pakai `<button>`", "`Tab` cannot reach it. Use `<button>`"], ["`<button>` bisa dicapai, ditekan dengan `Enter`, dan disebut sebagai tombol.", "A `<button>` can be reached, pressed with `Enter` and is announced as a button."]],
      [["Tidak ada masalah", "There is none"], ["Orang tanpa mouse tidak bisa memesan sama sekali.", "Someone without a mouse cannot order at all."]],
      [["Cukup ditambah `role=\"button\"`", "Just add `role=\"button\"`"], ["Namanya berubah, tapi `Tab` tetap tidak bisa mencapainya.", "Its name changes, but `Tab` still cannot reach it."]],
      [["Warnanya kurang jelas", "Its colour is unclear"], ["Bisa jadi, tapi masalah utamanya bukan itu.", "Maybe, but that is not the main problem."]],
    ],
  ),
  gap(
    "html-a11y-06",
    [
      ["Tombol yang hanya berisi ikon", "A button with only an icon"],
      ["Isi atribut yang memberi nama tombol, dan atribut yang menyembunyikan ikonnya dari pembaca layar.", "Fill in the attribute that names the button and the one that hides the icon from screen readers."],
      ["Keduanya diawali `aria-`. Yang pertama berarti \"label\", yang kedua berarti \"tersembunyi\".", "Both start with `aria-`. The first gives a label, the second makes something hidden."],
      ["Tanpa nama, pembaca layar hanya menyebut \"tombol\", atau membacakan nama simbolnya.", "Without a name, a screen reader says only \"button\" or reads out the symbol's name."],
    ],
    ['<button type="button" [[0]]="Tutup menu">\n  <span [[1]]="true">×</span>\n</button>', '<button type="button" [[0]]="Close menu">\n  <span [[1]]="true">×</span>\n</button>'],
    [["aria-label"], ["aria-hidden"]],
  ),
  build(
    "html-a11y-07",
    [
      ["Perbaiki untuk semua orang", "Fix it for everyone"],
      ["Tiga perbaikan: ubah `<div>` menjadi `<button type=\"button\">`, beri gambar `alt` berisi `Nastar`, dan tandai link `Menu` sebagai halaman aktif dengan `aria-current=\"page\"`.", "Three fixes: turn the `<div>` into a `<button type=\"button\">`, give the image the `alt` text `Nastar`, and mark the `Menu` link as the current page with `aria-current=\"page\"`."],
      ["Kerjakan satu per satu, dari atas. Isi tulisannya tidak berubah.", "Do them one at a time from the top. The text does not change."],
      ["Tidak ada yang berubah di layar, tapi halamannya kini bisa dipakai lebih banyak orang.", "Almost nothing changes on screen, but more people can now use the page."],
    ],
    '<a href="menu.html">Menu</a>\n<img src="/icon.svg" width="60" height="60" />\n<div>OK</div>\n',
    '<a href="menu.html" aria-current="page">Menu</a>\n<img src="/icon.svg" alt="Nastar" width="60" height="60" />\n<button type="button">OK</button>\n',
    [
      [["Link aktif ditandai", "The current link is marked"], { selector: "a", attr: { "aria-current": "page" } }],
      [["Gambar punya `alt`", "The image has an `alt`"], { selector: "img", attr: { alt: "Nastar" } }],
      [["`OK` adalah tombol sungguhan", "`OK` is a real button"], { selector: 'button[type="button"]', text: "OK" }],
      [["Tidak ada `<div>` lagi", "No `<div>` is left"], { selector: "div", exists: false }],
    ],
  ),

  ask(
    "html-details-05",
    ["Pilih elemennya", "Pick the element"],
    ["Rani ingin bertanya \"Yakin hapus pesanan?\" dan halaman di belakangnya tidak boleh diklik sampai dijawab. Mana yang tepat?", "Rani wants to ask \"Really delete the order?\", and the page behind must not be clickable until it is answered. What fits?"],
    ["Yang satu membuka isi di tempat. Yang lain tampil di atas halaman dan menguncinya.", "One opens content in place. The other shows on top of the page and locks it."],
    [
      [["`<dialog>` yang dibuka dengan `showModal()`", "A `<dialog>` opened with `showModal()`"], ["`showModal()` mengunci halaman di belakangnya, dan `Esc` menutupnya.", "`showModal()` locks the page behind it, and `Esc` closes it."]],
      [["`<details>`", "`<details>`"], ["Hanya membuka isi di tempat. Halamannya tetap bisa diklik.", "It only opens content in place. The page stays clickable."]],
      [["`<dialog open>`", "`<dialog open>`"], ["Jendelanya tampil, tapi halaman di belakangnya tidak terkunci.", "The window shows, but the page behind is not locked."]],
      [["`<aside>`", "`<aside>`"], ["Itu untuk isi sampingan, bukan jendela.", "That is for side content, not a window."]],
    ],
  ),
  gap(
    "html-details-06",
    [
      ["Tanya jawab yang bisa dibuka", "A question that opens"],
      ["Isi elemen pembungkusnya, elemen untuk pertanyaannya, dan atribut supaya terbuka dari awal.", "Fill in the wrapping element, the element for the question and the attribute that starts it opened."],
      ["Artinya \"rincian\", \"ringkasan\", dan \"terbuka\" dalam bahasa Inggris.", "Think: the finer points, a short version, and the opposite of closed."],
      ["Semuanya bekerja tanpa JavaScript, termasuk dengan keyboard.", "It all works without JavaScript, including with a keyboard."],
    ],
    ["<[[0]] [[2]]>\n  <[[1]]>Apakah bisa diantar?</summary>\n  <p>Bisa, untuk daerah Bandung.</p>\n</details>", "<[[0]] [[2]]>\n  <[[1]]>Do you deliver?</summary>\n  <p>Yes, within Bandung.</p>\n</details>"],
    [["details"], ["summary"], ["open"]],
  ),
  build(
    "html-details-07",
    [
      ["Dua tanya jawab", "Two questions"],
      ["Jadikan setiap judul dan paragraf satu `<details>`. Judulnya menjadi `<summary>`. Beri keduanya `name=\"faq\"` supaya hanya satu yang terbuka.", "Turn each title and paragraph into a `<details>`. The title becomes the `<summary>`. Give both `name=\"faq\"` so only one is open at a time."],
      ["`<summary>` menggantikan `<h3>`, dan harus menjadi isi pertama.", "`<summary>` replaces the `<h3>` and must come first."],
      ["Paragrafnya kini tersembunyi sampai pertanyaannya ditekan.", "The paragraphs now stay hidden until their question is pressed."],
    ],
    "<h3>Info 1</h3>\n<p>Bandung</p>\n\n<h3>Info 2</h3>\n<p>Nastar</p>\n",
    '<details name="faq">\n  <summary>Info 1</summary>\n  <p>Bandung</p>\n</details>\n\n<details name="faq">\n  <summary>Info 2</summary>\n  <p>Nastar</p>\n</details>\n',
    [
      [["Dua `<details>` bernama `faq`", "Two `<details>` named `faq`"], { selector: 'details[name="faq"]', count: 2 }],
      [["Setiap `<summary>` menjadi isi pertama", "Each `<summary>` comes first"], { selector: "details > summary:first-child", count: 2 }],
      [["Jawabannya ada di dalam", "The answers are inside"], { selector: "details > p", count: 2 }],
      [["`<h3>` sudah tidak dipakai", "`<h3>` is no longer used"], { selector: "h3", exists: false }],
    ],
  ),

  ask(
    "html-grafis-05",
    ["Logo untuk semua ukuran", "A logo for every size"],
    ["Rani butuh logo yang tajam di tab browser (16 piksel) dan di spanduk besar. Pakai apa?", "Rani needs a logo that is sharp in a browser tab (16 pixels) and on a large banner. What should she use?"],
    ["Pilih yang dihitung ulang dari bentuknya, bukan dari piksel.", "Choose the one that is worked out from shapes, not pixels."],
    [
      [["SVG", "SVG"], ["Bentuknya dihitung ulang di setiap ukuran, jadi selalu tajam.", "Its shapes are worked out again at every size, so it is always sharp."]],
      [["Canvas", "Canvas"], ["Isinya piksel, jadi buram saat diperbesar.", "It holds pixels, so it blurs when enlarged."]],
      [["Foto JPG", "A JPG photo"], ["JPG juga piksel, dan tidak punya latar transparan.", "A JPG is pixels too and has no see-through background."]],
      [["Emoji", "An emoji"], ["Bentuknya berbeda di setiap perangkat.", "It looks different on every device."]],
    ],
  ),
  gap(
    "html-grafis-06",
    [
      ["Lingkaran di tengah kertas", "A circle in the middle"],
      ["Kertasnya 100 × 100. Isi titik tengahnya, dan atribut untuk jari-jarinya.", "The sheet is 100 × 100. Fill in the centre and the attribute for the radius."],
      ["Tengah dari 100 adalah setengahnya. Jari-jari dalam bahasa Inggris adalah \"radius\", ambil huruf pertamanya.", "The middle of 100 is half of it. Take the first letter of \"radius\"."],
      ["`cx` dan `cy` adalah titik tengah, dihitung dari kiri atas.", "`cx` and `cy` are the centre, counted from the top left."],
    ],
    '<svg viewBox="0 0 100 100">\n  <circle cx="[[0]]" cy="[[1]]" [[2]]="40" fill="brown" />\n</svg>',
    [["50"], ["50"], ["r"]],
  ),
  build(
    "html-grafis-07",
    [
      ["Donat dari dua lingkaran", "A donut from two circles"],
      ["Gambar donat di tengah kertas 100 × 100: lingkaran `brown` berjari-jari 40, lalu lubang `white` berjari-jari 15 di atasnya. Beri `<svg>` `role=\"img\"` dan `aria-label=\"Donat\"`.", "Draw a donut in the middle of a 100 × 100 sheet: a `brown` circle with radius 40, then a `white` hole with radius 15 on top. Give the `<svg>` `role=\"img\"` and `aria-label=\"Donat\"`."],
      ["Yang ditulis belakangan digambar di atas. Jadi lubangnya ditulis kedua.", "Later shapes are drawn on top, so the hole comes second."],
      ["Kalau urutannya dibalik, lingkaran cokelat menutupi lubangnya.", "In the other order, the brown circle would cover the hole."],
    ],
    '<svg viewBox="0 0 100 100" width="200" height="200">\n\n</svg>\n',
    '<svg viewBox="0 0 100 100" width="200" height="200" role="img" aria-label="Donat">\n  <circle cx="50" cy="50" r="40" fill="brown" />\n  <circle cx="50" cy="50" r="15" fill="white" />\n</svg>\n',
    [
      [["Donatnya digambar lebih dulu", "The donut is drawn first"], { selector: "svg > circle:first-of-type", attr: { cx: "50", cy: "50", r: "40", fill: "brown" } }],
      [["Lubangnya di atas donat", "The hole is on top"], { selector: "svg > circle:last-of-type", attr: { cx: "50", cy: "50", r: "15", fill: "white" } }],
      [["Ada nama untuk pembaca layar", "It has a name for screen readers"], { selector: "svg", attr: { role: "img", "aria-label": "Donat" } }],
    ],
  ),

  ask(
    "html-api-05",
    ["`6 + 1` menjadi `61`", "`6 + 1` becomes `61`"],
    ["Rani menyimpan `6` di `localStorage`, mengambilnya lagi, lalu menambah 1. Hasilnya `61`. Kenapa?", "Rani saves `6` in `localStorage`, gets it back and adds 1. The result is `61`. Why?"],
    ["Ingat jenis data yang bisa disimpan di sana.", "Think about what kind of data it can hold."],
    [
      [["`localStorage` hanya menyimpan teks. Ubah dengan `Number(...)`", "`localStorage` only holds text. Convert it with `Number(...)`"], ["`\"6\" + 1` menempelkan teks. `Number(\"6\") + 1` menghitung.", "`\"6\" + 1` joins text. `Number(\"6\") + 1` calculates."]],
      [["`localStorage` rusak", "`localStorage` is broken"], ["Ia bekerja seperti seharusnya.", "It works as it should."]],
      [["Angkanya harus disimpan dua kali", "The number must be saved twice"], ["Menyimpan dua kali hanya menimpa isi yang sama.", "Saving twice only overwrites the same value."]],
      [["Halamannya harus di-refresh", "The page needs a refresh"], ["Refresh tidak mengubah teks menjadi angka.", "A refresh does not turn text into a number."]],
    ],
  ),
  gap(
    "html-api-06",
    [
      ["Simpan dan ambil lagi", "Save it and get it back"],
      ["Isi nama perintah untuk menyimpan dan mengambil, lalu yang mengubah object menjadi teks.", "Fill in the commands for saving and getting, then the one that turns an object into text."],
      ["\"Set\" dan \"get\", diikuti `Item`. Yang ketiga berarti \"jadikan string\". Perhatikan huruf besarnya.", "\"Set\" and \"get\", followed by `Item`. The third means \"make it a string\". Mind the capital letters."],
      ["`JSON.stringify` untuk menyimpan object, `JSON.parse` untuk mengembalikannya.", "`JSON.stringify` to save an object, `JSON.parse` to bring it back."],
    ],
    'const order = { cake: "Nastar", amount: 2 };\n\nlocalStorage.[[0]]("order", JSON.[[2]](order));\nconst text = localStorage.[[1]]("order");',
    [["setItem"], ["getItem"], ["stringify"]],
  ),
  challenge(
    "html-api-07",
    "js",
    {
      starter: "function pack(order) {\n  return order;\n}\n\nfunction unpack(text) {\n  return text;\n}\n",
      solution: "function pack(order) {\n  return JSON.stringify(order);\n}\n\nfunction unpack(text) {\n  return JSON.parse(text);\n}\n",
      checks: [{ call: "pack({ cake: 'Nastar', amount: 2 })", expect: '{"cake":"Nastar","amount":2}' }, { call: 'unpack(\'{"cake":"Bolu","amount":1}\')', expect: { cake: "Bolu", amount: 1 } }, { call: "unpack(pack({ amount: 6 })).amount + 1", expect: 7 }],
    },
    {
      title: "Bungkus pesanan untuk disimpan",
      prompt: "`localStorage` hanya menerima teks. Lengkapi `pack` supaya mengubah object menjadi teks, dan `unpack` supaya mengubah teks itu kembali menjadi object.",
      hint: "Keduanya ada di `JSON`: `stringify` untuk membungkus, `parse` untuk membuka.",
      explain: "Setelah dibuka lagi, angka tetap angka, jadi `6 + 1` menjadi `7`.",
      tests: ["Object menjadi teks", "Teks kembali menjadi object", "Angka tetap bisa dihitung"],
    },
    {
      title: "Pack an order for saving",
      prompt: "`localStorage` only accepts text. Complete `pack` so it turns an object into text, and `unpack` so it turns that text back into an object.",
      hint: "Both live in `JSON`: `stringify` to pack, `parse` to unpack.",
      explain: "After unpacking, a number is still a number, so `6 + 1` is `7`.",
      tests: ["The object becomes text", "The text becomes an object again", "Numbers can still be added"],
    },
  ),

  ask(
    "html-porto-05",
    ["Apa yang jangan ditaruh?", "What should stay out?"],
    ["Portofoliomu akan online dan bisa dibaca siapa saja. Mana yang sebaiknya **tidak** ditulis?", "Your portfolio will be online for anyone to read. What should you **not** write?"],
    ["Mana yang bisa dipakai orang asing untuk menipu atau mendatangimu?", "Which one could a stranger use to trick or find you?"],
    [
      [["Alamat rumah dan tanggal lahir", "Your home address and date of birth"], ["Data ini bisa dipakai untuk menipu, dan tidak dibutuhkan untuk menilai karyamu.", "It can be used to trick you, and nobody needs it to judge your work."]],
      [["Karya yang pernah kamu buat", "Work you have made"], ["Itu justru isi utama portofolio.", "That is the heart of a portfolio."]],
      [["Kota tempat tinggalmu", "The city you live in"], ["Kota saja cukup aman, dan membantu orang yang mencari di daerahmu.", "Just the city is fairly safe and helps people looking nearby."]],
      [["Kemampuan yang sedang dipelajari", "Skills you are learning"], ["Itu jujur dan berguna.", "That is honest and useful."]],
    ],
  ),
  order(
    "html-porto-06",
    [
      ["Dari laptop ke internet", "From laptop to internet"],
      ["Repository GitHub-mu sudah dibuat dan terhubung. Urutkan langkah menaruh portofolio online.", "Your GitHub repository is created and connected. Put the steps for putting the portfolio online in order."],
      ["File harus dicatat dulu di Git, baru dikirim, baru ditampilkan oleh GitHub Pages.", "Git must record the files first, then you send them, then GitHub Pages shows them."],
      ["GitHub Pages hanya bisa menampilkan yang sudah dikirim dengan `git push`.", "GitHub Pages can only show what you sent with `git push`."],
    ],
    ["git add .", 'git commit -m "Buat portofolio"', "git push -u origin main", "Pilih branch main di Settings, Pages", "Buka alamat github.io"],
    ["git add .", 'git commit -m "Create portfolio"', "git push -u origin main", "Choose branch main in Settings, Pages", "Open the github.io address"],
  ),
  gap(
    "html-porto-07",
    [
      ["Periksa sebelum dibagikan", "Check before you share"],
      ["Isi bagian yang sering lupa: bahasa halaman, deskripsi untuk Google, dan awalan supaya link membuka email.", "Fill in what people often forget: the page's language, the description for Google and the prefix that makes a link open email."],
      ["Atribut bahasa hanya empat huruf. Awalan email adalah \"mail\" dan \"to\".", "The language attribute has four letters. The email prefix joins \"mail\" and \"to\"."],
      ["`lang` menentukan logat pembaca layar, jadi sesuaikan dengan bahasa tulisanmu.", "`lang` sets a screen reader's accent, so match it to the language you write in."],
    ],
    ['<html [[0]]="id">\n  <head>\n    <meta name="[[1]]" content="Portofolio Budi" />\n  </head>\n  <body>\n    <a href="[[2]]:budi@contoh.com">Kirim email</a>\n  </body>\n</html>', '<html [[0]]="en">\n  <head>\n    <meta name="[[1]]" content="Budi\'s portfolio" />\n  </head>\n  <body>\n    <a href="[[2]]:budi@example.com">Send an email</a>\n  </body>\n</html>'],
    [["lang"], ["description"], ["mailto"]],
  ),
  build(
    "html-porto-08",
    [
      ["Portofolio mini", "A mini portfolio"],
      ["Bangun halaman lengkap: `<header>` berisi `<nav>` dengan dua link (`#karya` dan `#kontak`), `<main>` dengan satu `<h1>`, bagian `<section id=\"karya\">` berisi satu `<article>`, bagian `<section id=\"kontak\">` berisi link `mailto:`, lalu `<footer>`.", "Build a full page: a `<header>` holding a `<nav>` with two links (`#karya` for work and `#kontak` for contact), a `<main>` with one `<h1>`, a `<section id=\"karya\">` with one `<article>`, a `<section id=\"kontak\">` with a `mailto:` link, then a `<footer>`."],
      ["Tulis kerangkanya dulu tanpa isi, tekan Cek Jawaban, lalu lengkapi yang masih merah.", "Write the empty frame first, press Check, then fill in whatever is still red."],
      ["Ini kerangka yang sama dengan portofolio sungguhan. Isinya tinggal kamu ganti.", "This is the same frame as a real portfolio. Just swap in your own content."],
    ],
    "<header>\n\n</header>\n\n<main>\n\n</main>\n\n<footer></footer>\n",
    '<header>\n  <nav>\n    <a href="#karya">Karya</a>\n    <a href="#kontak">Kontak</a>\n  </nav>\n</header>\n\n<main>\n  <h1>Budi</h1>\n  <section id="karya">\n    <h2>Karya</h2>\n    <article>\n      <h3>Toko Rani</h3>\n    </article>\n  </section>\n  <section id="kontak">\n    <h2>Kontak</h2>\n    <a href="mailto:budi@contoh.com">Email</a>\n  </section>\n</main>\n\n<footer>© 2026 Budi</footer>\n',
    [
      [["Navigasi punya dua link", "The navigation has two links"], { selector: 'header nav a[href="#karya"], header nav a[href="#kontak"]', count: 2 }],
      [["Satu judul utama di `<main>`", "One main title in `<main>`"], { selector: "main h1", count: 1 }],
      [["Bagian karya berisi satu artikel", "The work part holds one article"], { selector: "main section#karya article", count: 1 }],
      [["Bagian kontak punya link email", "The contact part has an email link"], { selector: 'main section#kontak a[href^="mailto:"]', count: 1 }],
      [["Ada `<footer>` setelah `<main>`", "There is a `<footer>` after `<main>`"], { selector: "main ~ footer", exists: true }],
    ],
  ),
];
