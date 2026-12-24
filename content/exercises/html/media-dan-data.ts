import { ask, build, gap, order } from "@/lib/exercise-pack";

/** Modules 3 and 4: links, images, media, lists and tables. */
export const mediaDanData = [
  ask(
    "html-link-05",
    ["Link yang salah alamat", "A link that goes astray"],
    ["Rani menulis `<a href=\"www.google.com\">Google</a>`. Saat ditekan, browser mencari file di foldernya sendiri. Kenapa?", "Rani writes `<a href=\"www.google.com\">Google</a>`. When pressed, the browser looks for a file in her own folder. Why?"],
    ["Browser butuh tanda bahwa alamat itu ada di web lain.", "The browser needs a sign that the address is on another site."],
    [
      [["`https://` belum ditulis", "`https://` is missing"], ["Tanpa `https://`, alamatnya dianggap nama file di web yang sama.", "Without `https://`, it counts as a file name on the same site."]],
      [["Google tidak bisa dijadikan link", "You cannot link to Google"], ["Semua alamat web bisa dijadikan link.", "Any web address can be linked."]],
      [["`target=\"_blank\"` belum ditulis", "`target=\"_blank\"` is missing"], ["Itu hanya membuka tab baru. Tujuannya tetap salah.", "That only opens a new tab. The destination is still wrong."]],
      [["Teksnya harus sama dengan alamatnya", "The text must match the address"], ["Teks link bebas, dan tidak menentukan tujuan.", "Link text can be anything and does not set the destination."]],
    ],
  ),
  gap(
    "html-link-06",
    [
      ["Lompat ke bagian Lokasi", "Jump to the Location part"],
      ["Lengkapi pasangan ini supaya menekan link membawa pembaca ke judul Lokasi.", "Complete the pair so pressing the link takes the reader to the Location title."],
      ["Di link, nama tujuannya diawali tanda pagar. Di judulnya, atribut pemberi nama hanya dua huruf.", "In the link, the target name starts with a hash sign. On the title, the naming attribute has two letters."],
      ["`#` hanya ditulis di `href`. Di `id`, cukup namanya.", "The `#` is only written in `href`. The `id` holds just the name."],
    ],
    ['<a href="[[0]]">Lihat lokasi</a>\n\n<h2 [[1]]="lokasi">Lokasi</h2>', '<a href="[[0]]">See our location</a>\n\n<h2 [[1]]="lokasi">Location</h2>'],
    [["#lokasi"], ["id"]],
  ),
  build(
    "html-link-07",
    [
      ["Tiga link kontak", "Three contact links"],
      ["Buat `Info` menuju bagian `#info`, `Telepon` menelepon `+6281200000000`, dan `Peta` membuka `https://maps.google.com` di tab baru.", "Make `Info` go to the `#info` part, `Telepon` (phone) call `+6281200000000`, and `Peta` (map) open `https://maps.google.com` in a new tab."],
      ["Telepon memakai awalan `tel:`. Tab baru memakai atribut `target`.", "Phone numbers use the prefix `tel:`. A new tab uses the `target` attribute."],
      ["Isi `href` menentukan apa yang terjadi: pindah bagian, menelepon, atau membuka web lain.", "The `href` decides what happens: jump to a part, call, or open another site."],
    ],
    "<a>Info</a>\n<a>Telepon</a>\n<a>Peta</a>\n\n<h2 id=\"info\">Info</h2>\n",
    '<a href="#info">Info</a>\n<a href="tel:+6281200000000">Telepon</a>\n<a href="https://maps.google.com" target="_blank">Peta</a>\n\n<h2 id="info">Info</h2>\n',
    [
      [["`Info` menuju `#info`", "`Info` goes to `#info`"], { selector: 'a[href="#info"]', text: "Info" }],
      [["`Telepon` memakai `tel:`", "`Telepon` uses `tel:`"], { selector: 'a[href="tel:+6281200000000"]', text: "Telepon" }],
      [["`Peta` menuju alamat lengkap", "`Peta` goes to the full address"], { selector: 'a[href^="https://maps.google.com"]', text: "Peta" }],
      [["`Peta` terbuka di tab baru", "`Peta` opens in a new tab"], { selector: 'a[target="_blank"]', count: 1, text: "Peta" }],
    ],
  ),

  gap(
    "html-path-05",
    [
      ["Tiga petunjuk jalan", "Three sets of directions"],
      ["Kamu menulis di `halaman/menu.html`. Isi path ke `index.html` di folder utama, ke `kontak.html` di folder yang sama, dan ke `gambar/donat.jpg`.", "You are writing in `halaman/menu.html` (`halaman` means pages). Fill in the paths to `index.html` in the main folder, to `kontak.html` in the same folder, and to `gambar/donat.jpg`."],
      ["Keluar satu folder ditulis dengan dua titik dan garis miring. Kalau sefolder, tulis namanya saja.", "Going out one folder is two dots and a slash. In the same folder, write just the name."],
      ["Titik awalnya selalu letak file yang sedang kamu tulis, yaitu folder `halaman`.", "The starting point is always where your file is: the `halaman` folder."],
    ],
    '<a href="[[0]]">1</a>\n<a href="[[1]]">2</a>\n<img src="[[2]]" alt="Donat" />',
    [["../index.html"], ["kontak.html", "./kontak.html"], ["../gambar/donat.jpg"]],
  ),
  ask(
    "html-path-06",
    ["Bekerja di laptop, hilang saat online", "Works on the laptop, gone online"],
    ["Foto tampil di laptop Rani, tapi hilang setelah webnya online. Filenya `Donat.JPG`, kodenya `src=\"gambar/donat.jpg\"`. Apa sebabnya?", "A photo shows on Rani's laptop but disappears once the site is online. The file is `Donat.JPG`, the code says `src=\"gambar/donat.jpg\"`. Why?"],
    ["Bandingkan setiap hurufnya. Kebanyakan server lebih teliti daripada laptop.", "Compare every letter. Most servers are stricter than laptops."],
    [
      [["Besar kecil hurufnya berbeda", "Upper and lower case differ"], ["Windows dan macOS biasanya menganggap keduanya sama. Server Linux tidak.", "Windows and macOS usually treat them as the same. A Linux server does not."]],
      [["Server tidak mendukung foto JPG", "The server does not support JPG photos"], ["Semua server bisa mengirim JPG.", "Every server can send a JPG."]],
      [["Path-nya harus diawali `C:\\`", "The path must start with `C:\\`"], ["Itu alamat di satu laptop saja. Orang lain tidak punya.", "That address exists on one laptop only."]],
      [["Path relatif hanya bekerja di laptop", "Relative paths only work on a laptop"], ["Path relatif juga bekerja di server, selama nama dan foldernya sama.", "They work on a server too, as long as names and folders match."]],
    ],
  ),
  build(
    "html-path-07",
    [
      ["Betulkan path di halaman resep", "Fix the paths on the recipe page"],
      ["File ini adalah `halaman/resep.html`. Betulkan: `Beranda` ke `index.html` di folder utama, `Menu` ke `menu.html` di folder yang sama, dan foto di `gambar/donat.jpg`.", "This file is `halaman/resep.html` (pages/recipe). Fix it: `Beranda` (home) goes to `index.html` in the main folder, `Menu` to `menu.html` in the same folder, and the photo is in `gambar/donat.jpg`."],
      ["Dua di antaranya perlu keluar dari folder `halaman` dulu.", "Two of them need to leave the `halaman` folder first."],
      ["`Menu` tidak butuh nama folder, karena kamu sudah ada di dalam `halaman`.", "`Menu` needs no folder name, because you are already inside `halaman`."],
    ],
    '<a id="home" href="index.html">Beranda</a>\n<a id="menu" href="halaman/menu.html">Menu</a>\n<img src="gambar/donat.jpg" alt="Donat" />\n',
    '<a id="home" href="../index.html">Beranda</a>\n<a id="menu" href="menu.html">Menu</a>\n<img src="../gambar/donat.jpg" alt="Donat" />\n',
    [
      [["`Beranda` keluar satu folder", "`Beranda` goes out one folder"], { selector: "#home", attr: { href: "../index.html" } }],
      [["`Menu` langsung nama filenya", "`Menu` is just the file name"], { selector: "#menu", attr: { href: "menu.html" } }],
      [["Foto keluar satu folder, lalu masuk `gambar`", "The photo goes out one folder, then into `gambar`"], { selector: "img", attr: { src: "../gambar/donat.jpg" } }],
    ],
  ),

  ask(
    "html-gambar-05",
    ["Pilih teks pengganti", "Choose the alternative text"],
    ["Foto di halaman menu memperlihatkan enam donat gula di piring. Mana `alt` yang paling berguna?", "A photo on the menu page shows six sugar donuts on a plate. Which `alt` is the most useful?"],
    ["Bayangkan kamu menjelaskan foto itu lewat telepon.", "Imagine describing the photo over the phone."],
    [
      [["`Enam donat gula di atas piring`", "`Six sugar donuts on a plate`"], ["Orang yang tidak melihat fotonya tahu isinya.", "Someone who cannot see the photo knows what is in it."]],
      [["`gambar`", "`image`"], ["Pembaca layar sudah menyebut bahwa ini gambar. Isinya tetap tidak diketahui.", "A screen reader already says it is an image. The content stays unknown."]],
      [["`donat.jpg`", "`donut.jpg`"], ["Nama file tidak menjelaskan apa yang terlihat.", "A file name does not describe what you see."]],
      [["Dikosongkan: `alt=\"\"`", "Empty: `alt=\"\"`"], ["Itu hanya untuk hiasan. Foto menu berisi informasi.", "That is only for decoration. A menu photo carries information."]],
    ],
  ),
  gap(
    "html-gambar-06",
    [
      ["Foto dengan keterangan", "A photo with a caption"],
      ["Isi elemen pembungkusnya, atribut path-nya, atribut teks penggantinya, dan elemen keterangannya.", "Fill in the wrapping element, the attribute for the path, the attribute for alternative text and the caption element."],
      ["Path gambar memakai singkatan dari \"source\". Elemen keterangannya diawali nama pembungkusnya, lalu \"caption\".", "The image path uses an abbreviation of \"source\". The caption element starts with \"fig\" and ends with \"caption\"."],
      ["`<figure>` menyatukan foto dan keterangannya, jadi pembaca layar tahu keduanya berhubungan.", "`<figure>` joins the photo and its caption, so a screen reader knows they belong together."],
    ],
    ['<[[0]]>\n  <img [[1]]="gambar/donat.jpg" [[2]]="Donat gula di piring" />\n  <[[3]]>Donat gula, Rp4.000</figcaption>\n</figure>', '<[[0]]>\n  <img [[1]]="images/donut.jpg" [[2]]="Sugar donuts on a plate" />\n  <[[3]]>Sugar donuts, 4,000</figcaption>\n</figure>'],
    [["figure"], ["src"], ["alt"], ["figcaption"]],
  ),
  build(
    "html-gambar-07",
    [
      ["Foto yang tidak membuat halaman melompat", "A photo that does not make the page jump"],
      ["Pasang gambar `/icon.svg` dengan `alt` berisi `Logo Rani`, lebar `120`, dan tinggi `120`.", "Show the image `/icon.svg` with the `alt` text `Logo Rani`, width `120` and height `120`."],
      ["Semuanya atribut di satu elemen `<img>`. Ukurannya angka saja, tanpa `px`.", "They are all attributes of one `<img>`. Sizes are plain numbers without `px`."],
      ["Dengan lebar dan tinggi, browser menyiapkan tempat sebelum gambarnya datang.", "With a width and height, the browser reserves the space before the image arrives."],
    ],
    "<h1>Toko Rani</h1>\n\n<p>Nastar</p>\n",
    '<h1>Toko Rani</h1>\n<img src="/icon.svg" alt="Logo Rani" width="120" height="120" />\n<p>Nastar</p>\n',
    [
      [["Gambarnya `/icon.svg`", "The image is `/icon.svg`"], { selector: "img", attr: { src: "/icon.svg" } }],
      [["`alt` berisi `Logo Rani`", "`alt` says `Logo Rani`"], { selector: "img", attr: { alt: "Logo Rani" } }],
      [["Lebar dan tingginya 120", "Width and height are 120"], { selector: "img", attr: { width: "120", height: "120" } }],
    ],
  ),

  ask(
    "html-responsif-05",
    ["`srcset` atau `<picture>`?", "`srcset` or `<picture>`?"],
    ["Rani punya foto donat yang **sama** dalam tiga ukuran: 480, 800, dan 1200 piksel. Ia ingin HP mengunduh yang kecil. Mana yang tepat?", "Rani has the **same** donut photo in three sizes: 480, 800 and 1200 pixels. She wants phones to download the small one. What fits?"],
    ["Tanyakan: gambarnya berbeda, atau hanya ukurannya?", "Ask: is it a different picture, or only a different size?"],
    [
      [["`<img>` dengan `srcset` dan `sizes`", "`<img>` with `srcset` and `sizes`"], ["Browser memilih ukuran yang cukup untuk layarnya.", "The browser picks a size that is big enough for the screen."]],
      [["`<picture>` dengan tiga `<img>`", "`<picture>` with three `<img>`"], ["`<picture>` hanya berisi satu `<img>`, dan dipakai kalau gambarnya berbeda.", "`<picture>` holds a single `<img>` and is for different pictures."]],
      [["Tiga `<img>`, dua disembunyikan CSS", "Three `<img>`, two hidden with CSS"], ["Gambar yang disembunyikan tetap diunduh, jadi malah lebih berat.", "Hidden images are often still downloaded, so it gets heavier."]],
      [["Foto 1200 dengan `width=\"480\"`", "The 1200 photo with `width=\"480\"`"], ["Tampilannya kecil, tapi file yang diunduh tetap yang besar.", "It looks small, but the big file is still downloaded."]],
    ],
  ),
  gap(
    "html-responsif-06",
    [
      ["Daftar ukuran foto", "The list of photo sizes"],
      ["Isi nama atribut untuk daftar pilihan, satuan lebar file 1200 piksel, dan atribut untuk lebar tampilnya.", "Fill in the attribute for the list of choices, the width unit of the 1200-pixel file, and the attribute for how wide it shows."],
      ["Daftarnya adalah \"src\" ditambah \"set\". Lebar file ditulis angka lalu huruf `w`.", "The list is \"src\" plus \"set\". A file's width is a number followed by the letter `w`."],
      ["`srcset` bilang apa saja yang tersedia, `sizes` bilang seberapa lebar nanti tampil.", "`srcset` says what is available, `sizes` says how wide it will show."],
    ],
    ['<img\n  src="donat-480.jpg"\n  [[0]]="donat-480.jpg 480w, donat-1200.jpg [[1]]"\n  [[2]]="(min-width: 800px) 600px, 100vw"\n  alt="Donat gula"\n/>', '<img\n  src="donut-480.jpg"\n  [[0]]="donut-480.jpg 480w, donut-1200.jpg [[1]]"\n  [[2]]="(min-width: 800px) 600px, 100vw"\n  alt="Sugar donuts"\n/>'],
    [["srcset"], ["1200w"], ["sizes"]],
  ),
  build(
    "html-responsif-07",
    [
      ["Banner untuk dua layar", "A banner for two screens"],
      ["Buat `<picture>`: layar minimal `600px` memakai `/lebar.svg`, yang lain memakai `/tegak.svg`. Teks penggantinya `Banner Rani`.", "Make a `<picture>`: screens of at least `600px` use `/lebar.svg` (wide), others use `/tegak.svg` (tall). The alternative text is `Banner Rani`."],
      ["`<source>` memakai `media` dan `srcset`, dan ditulis sebelum `<img>`.", "`<source>` uses `media` and `srcset`, and comes before the `<img>`."],
      ["`<img>` wajib ada: itulah yang tampil, dan di situlah `alt` ditulis.", "The `<img>` is required: it is what shows, and it holds the `alt`."],
    ],
    "<picture>\n\n</picture>\n",
    '<picture>\n  <source media="(min-width: 600px)" srcset="/lebar.svg" />\n  <img src="/tegak.svg" alt="Banner Rani" />\n</picture>\n',
    [
      [["`<source>` untuk layar minimal 600px", "`<source>` for screens of at least 600px"], { selector: "picture source", attr: { media: "(min-width: 600px)" } }],
      [["`<source>` memakai `/lebar.svg`", "`<source>` uses `/lebar.svg`"], { selector: "picture source", attr: { srcset: "/lebar.svg" } }],
      [["`<img>` memakai `/tegak.svg` dan punya `alt`", "`<img>` uses `/tegak.svg` and has an `alt`"], { selector: "picture source ~ img", attr: { src: "/tegak.svg", alt: "Banner Rani" } }],
    ],
  ),

  ask(
    "html-video-05",
    ["Video yang tidak mau jalan sendiri", "A video that will not start by itself"],
    ["Rani memasang `<video src=\"dapur.mp4\" autoplay loop>`. Videonya diam saja saat halaman dibuka. Apa yang kurang?", "Rani adds `<video src=\"kitchen.mp4\" autoplay loop>`. It stays still when the page opens. What is missing?"],
    ["Browser melindungi pengunjung dari suara yang tiba-tiba.", "Browsers protect visitors from sudden sound."],
    [
      [["`muted`", "`muted`"], ["Browser hanya mengizinkan video tanpa suara untuk jalan sendiri.", "Browsers only let silent videos start on their own."]],
      [["`controls`", "`controls`"], ["`controls` memberi tombol, tapi tidak membuatnya jalan sendiri.", "`controls` adds buttons but does not make it start."]],
      [["`poster`", "`poster`"], ["Itu gambar sebelum video diputar.", "That is the image shown before it plays."]],
      [["Dua kali `autoplay`", "`autoplay` twice"], ["Atribut yang sama ditulis dua kali tidak menambah apa pun.", "Repeating an attribute adds nothing."]],
    ],
  ),
  gap(
    "html-video-06",
    [
      ["Video yang bisa dipakai semua orang", "A video everyone can use"],
      ["Isi atribut untuk tombol putar, elemen untuk file videonya, dan elemen untuk teks terjemahannya.", "Fill in the attribute for the play buttons, the element for the video file and the element for the captions."],
      ["Yang kedua adalah kata Inggris untuk \"sumber\". Yang ketiga berarti \"jalur\".", "The second is the word for where something comes from. The third is also the word for a path or a rail."],
      ["Teks terjemahan membantu orang tuli, dan siapa pun yang menonton tanpa suara.", "Captions help deaf people and anyone watching without sound."],
    ],
    '<video [[0]] width="640" height="360">\n  <[[1]] src="video/dapur.mp4" type="video/mp4" />\n  <[[2]] kind="captions" src="video/dapur.vtt" srclang="id" label="Indonesia" />\n</video>',
    [["controls"], ["source"], ["track"]],
  ),
  build(
    "html-video-07",
    [
      ["Video hiasan dan video resep", "A decorative and a recipe video"],
      ["Video `#hiasan` harus jalan sendiri tanpa suara dan berulang. Video `#resep` harus punya tombol dan gambar awal `/icon.svg`.", "The video `#hiasan` (decoration) must start by itself, silently, and repeat. The video `#resep` (recipe) needs buttons and the cover image `/icon.svg`."],
      ["Yang pertama butuh tiga atribut tanpa nilai. Yang kedua butuh `controls` dan `poster`.", "The first needs three attributes without values. The second needs `controls` and `poster`."],
      ["Video hiasan tidak butuh tombol, tapi video yang ditonton orang selalu membutuhkannya.", "A decorative video needs no buttons, but one people watch always does."],
    ],
    '<video id="hiasan"></video>\n<video id="resep"></video>\n',
    '<video id="hiasan" autoplay muted loop></video>\n<video id="resep" controls poster="/icon.svg"></video>\n',
    [
      [["`#hiasan` jalan sendiri tanpa suara", "`#hiasan` starts by itself, silently"], { selector: "#hiasan[autoplay][muted]", exists: true }],
      [["`#hiasan` berulang", "`#hiasan` repeats"], { selector: "#hiasan[loop]", exists: true }],
      [["`#resep` punya tombol", "`#resep` has buttons"], { selector: "#resep[controls]", exists: true }],
      [["`#resep` punya gambar awal", "`#resep` has a cover image"], { selector: "#resep", attr: { poster: "/icon.svg" } }],
    ],
  ),

  ask(
    "html-iframe-05",
    ["Kotak yang menolak", "The box that refuses"],
    ["Rani menyalin alamat dari address bar YouTube ke `<iframe src>`. Kotaknya bertulisan \"refused to connect\". Apa solusinya?", "Rani copies the address from YouTube's address bar into `<iframe src>`. The box says \"refused to connect\". What is the fix?"],
    ["Halaman biasa YouTube menolak disematkan, tapi ada alamat khusus untuk itu.", "YouTube's normal page refuses to be embedded, but there is a special address for it."],
    [
      [["Pakai kode dari **Share**, **Embed**", "Use the code from **Share**, **Embed**"], ["Kode itu memakai alamat `/embed/` yang memang boleh disematkan.", "That code uses an `/embed/` address, which may be embedded."]],
      [["Perbesar `width` dan `height`", "Make `width` and `height` bigger"], ["Ukuran tidak mengubah izin dari YouTube.", "Size does not change YouTube's permission."]],
      [["Hapus `https://`", "Remove `https://`"], ["Browser malah mencari file di foldermu.", "Then the browser looks for a file in your folder."]],
      [["Unduh videonya lalu unggah sendiri", "Download the video and upload it yourself"], ["Itu video milik orang lain, dan tidak perlu.", "It belongs to someone else, and it is not needed."]],
    ],
  ),
  gap(
    "html-iframe-06",
    [
      ["Peta dan ikon tab", "A map and a tab icon"],
      ["Isi nilai `rel` untuk ikon tab, atribut yang dibacakan pembaca layar, dan nilai supaya petanya dimuat belakangan.", "Fill in the `rel` value for a tab icon, the attribute a screen reader reads out, and the value that loads the map later."],
      ["Yang ketiga adalah kata Inggris untuk \"malas\".", "The third is the word for someone who avoids work."],
      ["`loading=\"lazy\"` menunggu sampai petanya hampir terlihat, jadi halaman lebih cepat tampil.", "`loading=\"lazy\"` waits until the map is almost in view, so the page shows sooner."],
    ],
    ['<link rel="[[0]]" href="gambar/ikon.svg" type="image/svg+xml" />\n\n<iframe src="https://www.google.com/maps/embed?pb=..." [[1]]="Peta Toko Rani" loading="[[2]]"></iframe>', '<link rel="[[0]]" href="images/icon.svg" type="image/svg+xml" />\n\n<iframe src="https://www.google.com/maps/embed?pb=..." [[1]]="Map of Rani\'s shop" loading="[[2]]"></iframe>'],
    [["icon"], ["title"], ["lazy"]],
  ),
  build(
    "html-iframe-07",
    [
      ["Isi yang hilang setelah iframe", "Content lost after an iframe"],
      ["Paragraf `Info` tidak tampil, karena iframe-nya belum ditutup. Tutup, lalu tambahkan `title` berisi `Peta Rani` dan `loading` berisi `lazy`.", "The paragraph `Info` does not show because the iframe was never closed. Close it, then add a `title` saying `Peta Rani` (Rani's map) and set `loading` to `lazy`."],
      ["Iframe selalu butuh tag penutup, walaupun isinya kosong.", "An iframe always needs a closing tag, even when it is empty."],
      ["Tanpa `</iframe>`, browser menganggap sisa halaman sebagai isi iframe.", "Without `</iframe>`, the browser takes the rest of the page as the iframe's content."],
    ],
    '<iframe srcdoc="<p>Bandung</p>">\n<p id="info">Info</p>\n',
    '<iframe srcdoc="<p>Bandung</p>" title="Peta Rani" loading="lazy"></iframe>\n<p id="info">Info</p>\n',
    [
      [["Paragraf `Info` tampil lagi", "The paragraph `Info` shows again"], { selector: "#info", text: "Info" }],
      [["Iframe punya `title`", "The iframe has a `title`"], { selector: "iframe", attr: { title: "Peta Rani" } }],
      [["Iframe dimuat belakangan", "The iframe loads later"], { selector: "iframe", attr: { loading: "lazy" } }],
    ],
  ),

  ask(
    "html-list-05",
    ["Berpoin atau bernomor?", "Bullets or numbers?"],
    ["Mana yang harus memakai `<ol>`?", "Which one needs an `<ol>`?"],
    ["Acak urutannya di kepalamu. Kalau artinya rusak, urutannya penting.", "Shuffle the order in your head. If it stops making sense, the order matters."],
    [
      [["Langkah mengganti ban", "The steps for changing a tyre"], ["Kalau dibalik, bannya copot. Urutannya penting.", "Swap them and the wheel falls off. The order matters."]],
      [["Rasa donat yang tersedia", "The donut flavours available"], ["Boleh ditulis dalam urutan apa pun, jadi `<ul>`.", "Any order works, so use `<ul>`."]],
      [["Link di menu navigasi", "Links in a navigation menu"], ["Menu adalah kumpulan pilihan, bukan langkah. Pakai `<ul>`.", "A menu is a set of choices, not steps. Use `<ul>`."]],
      [["Bahan di resep", "Ingredients in a recipe"], ["Bahan tidak punya urutan. Pakai `<ul>`.", "Ingredients have no order. Use `<ul>`."]],
    ],
  ),
  order(
    "html-list-06",
    [
      ["Daftar di dalam daftar", "A list inside a list"],
      ["Susun daftar ini supaya `Gula` menjadi bagian dari `Donat`, dan `Bolu` tetap di daftar utama.", "Arrange this list so `Sugar` is part of `Donuts` and `Sponge cake` stays in the main list."],
      ["Daftar kecil ditaruh sebelum `</li>` milik Donat.", "The smaller list goes before the `</li>` that belongs to Donuts."],
      ["`<ul>` yang kecil ada **di dalam** `<li>` Donat, bukan di sebelahnya.", "The smaller `<ul>` sits **inside** the Donuts `<li>`, not next to it."],
    ],
    ["<ul>", "  <li>Donat", "    <ul>", "      <li>Gula</li>", "    </ul>", "  </li>", "  <li>Bolu</li>", "</ul>"],
    ["<ul>", "  <li>Donuts", "    <ul>", "      <li>Sugar</li>", "    </ul>", "  </li>", "  <li>Sponge cake</li>", "</ul>"],
  ),
  build(
    "html-list-07",
    [
      ["Menu dan langkah", "Menu and steps"],
      ["Jadikan dua link ini daftar berpoin di dalam `<nav>`. Jadikan `Mix` dan `Oven` daftar bernomor di bawahnya.", "Turn the two links into a bulleted list inside `<nav>`. Turn `Mix` and `Oven` into a numbered list below."],
      ["Setiap isi dibungkus `<li>`. Link tetap ada di dalam `<li>`-nya.", "Wrap each item in `<li>`. The links stay inside their `<li>`."],
      ["Pembaca layar kini menyebut jumlah isinya: \"daftar, 2 item\".", "A screen reader now says how many there are: \"list, 2 items\"."],
    ],
    '<nav>\n  <a href="#menu">Menu</a>\n  <a href="#info">Info</a>\n</nav>\n\n<p>1. Mix</p>\n<p>2. Oven</p>\n',
    '<nav>\n  <ul>\n    <li><a href="#menu">Menu</a></li>\n    <li><a href="#info">Info</a></li>\n  </ul>\n</nav>\n\n<ol>\n  <li>Mix</li>\n  <li>Oven</li>\n</ol>\n',
    [
      [["Dua link di daftar berpoin", "Two links in a bulleted list"], { selector: "nav > ul > li > a", count: 2 }],
      [["Dua langkah di daftar bernomor", "Two steps in a numbered list"], { selector: "ol > li", count: 2 }],
      [["Nomornya tidak diketik sendiri", "The numbers are not typed by hand"], { selector: "ol > li", text: "Mix" }],
      [["Paragraf lamanya sudah tidak ada", "The old paragraphs are gone"], { selector: "p", exists: false }],
    ],
  ),

  gap(
    "html-tabel-05",
    [
      ["Isi kerangka tabel", "Fill in the table skeleton"],
      ["Isi elemen untuk judul tabel, satu baris, sel judul, dan sel isi.", "Fill in the elements for the table's title, one row, a header cell and a data cell."],
      ["\"table row\", \"table header\", dan \"table data\" disingkat menjadi dua huruf.", "\"Table row\", \"table header\" and \"table data\" are each shortened to two letters."],
      ["Tabel ditulis baris demi baris. Kolom terbentuk karena jumlah selnya sama.", "A table is written row by row. Columns appear because the cell counts match."],
    ],
    ['<table>\n  <[[0]]>Harga donat</caption>\n  <[[1]]>\n    <[[2]] scope="col">Rasa</th>\n    <th scope="col">Harga</th>\n  </tr>\n  <tr>\n    <[[3]]>Gula</td>\n    <td>Rp4.000</td>\n  </tr>\n</table>', '<table>\n  <[[0]]>Donut prices</caption>\n  <[[1]]>\n    <[[2]] scope="col">Flavour</th>\n    <th scope="col">Price</th>\n  </tr>\n  <tr>\n    <[[3]]>Sugar</td>\n    <td>4,000</td>\n  </tr>\n</table>'],
    [["caption"], ["tr"], ["th"], ["td"]],
  ),
  ask(
    "html-tabel-06",
    ["Kapan memakai tabel?", "When to use a table?"],
    ["Mana yang cocok dibuat dengan `<table>`?", "Which of these suits a `<table>`?"],
    ["Tabel untuk data yang punya baris dan kolom, bukan untuk menata halaman.", "Tables are for data with rows and columns, not for arranging a page."],
    [
      [["Jadwal kereta: jam, tujuan, dan peron", "A train timetable: time, destination and platform"], ["Setiap baris punya data yang sama jenisnya. Itulah tabel.", "Every row holds the same kinds of data. That is a table."]],
      [["Menu di kiri dan isi halaman di kanan", "A menu on the left and the page on the right"], ["Itu tata letak, tugas CSS.", "That is layout, which is CSS's job."]],
      [["Tiga foto yang berjajar", "Three photos side by side"], ["Foto berjajar juga tata letak. Pakai CSS.", "Photos in a row are layout too. Use CSS."]],
      [["Form dengan dua kolom", "A form with two columns"], ["Form memakai `<label>` dan `<input>`. Letaknya diatur CSS.", "Forms use `<label>` and `<input>`. CSS places them."]],
    ],
  ),
  build(
    "html-tabel-07",
    [
      ["Tabel yang kekurangan sel", "A table with a missing cell"],
      ["Baris `Bolu` kekurangan stok, dan judul kolomnya masih sel biasa. Tambahkan stok `4` di baris Bolu, ubah baris pertama menjadi sel judul, dan beri judul tabel `Stok`.", "The `Bolu` row has no stock, and the column headers are still ordinary cells. Add a stock of `4` to the Bolu row, turn the first row into header cells, and give the table the title `Stok` (stock)."],
      ["Sel judul memakai `<th>`. Judul tabel ditulis tepat setelah `<table>`.", "Header cells use `<th>`. The table's title goes right after `<table>`."],
      ["Setiap baris harus punya jumlah sel yang sama, supaya kolomnya lurus.", "Every row needs the same number of cells so the columns line up."],
    ],
    "<table>\n  <tr><td>Menu</td><td>Stok</td></tr>\n  <tr><td>Nastar</td><td>9</td></tr>\n  <tr><td>Bolu</td></tr>\n</table>\n",
    "<table>\n  <caption>Stok</caption>\n  <tr><th>Menu</th><th>Stok</th></tr>\n  <tr><td>Nastar</td><td>9</td></tr>\n  <tr><td>Bolu</td><td>4</td></tr>\n</table>\n",
    [
      [["Judul tabelnya `Stok`", "The table's title is `Stok`"], { selector: "table caption", text: "Stok" }],
      [["Baris pertama berisi dua sel judul", "The first row has two header cells"], { selector: "tr:first-child > th", count: 2 }],
      [["Stok Bolu adalah 4", "Bolu's stock is 4"], { selector: "tr:nth-child(3) > td:nth-child(2)", text: "4" }],
      [["Isi tabel ada empat sel", "The body has four cells"], { selector: "td", count: 4 }],
    ],
  ),

  ask(
    "html-span-05",
    ["Hitung selnya", "Count the cells"],
    ["Sebuah tabel punya **empat** kolom. Baris terakhirnya diawali `<th colspan=\"3\">Total</th>`. Berapa sel lagi yang harus ditulis di baris itu?", "A table has **four** columns. Its last row starts with `<th colspan=\"3\">Total</th>`. How many more cells must that row have?"],
    ["Jatah setiap baris harus berjumlah empat.", "Every row must add up to four."],
    [
      [["1 sel", "1 cell"], ["3 dari `colspan` ditambah 1 menjadi 4.", "3 from the `colspan` plus 1 makes 4."]],
      [["3 sel", "3 cells"], ["3 ditambah 3 menjadi 6, jadi tabelnya melebar.", "3 plus 3 is 6, so the table grows wider."]],
      [["4 sel", "4 cells"], ["Sel yang digabung juga memakai tempat, jadi tidak perlu ditulis lagi.", "The merged cell takes space too, so those are not written again."]],
      [["Tidak ada", "None"], ["Baru 3 dari 4 tempat yang terisi. Ada lubang di kanan.", "Only 3 of 4 places are filled. There is a hole on the right."]],
    ],
  ),
  gap(
    "html-span-06",
    [
      ["Jadwal hari Sabtu", "Saturday's schedule"],
      ["Sel `Sabtu` harus memanjang ke bawah untuk dua baris. Isi atribut dan angkanya.", "The `Saturday` cell must stretch down over two rows. Fill in the attribute and the number."],
      ["Ke bawah berarti melewati beberapa baris, dan baris adalah \"row\".", "Going down means crossing rows."],
      ["Baris kedua hanya menulis satu sel, karena tempat pertamanya sudah diisi Sabtu.", "The second row writes only one cell, because Saturday already fills its first place."],
    ],
    ['<tr>\n  <th [[0]]="[[1]]">Sabtu</th>\n  <td>08.00 Donat</td>\n</tr>\n<tr>\n  <td>10.00 Bolu</td>\n</tr>', '<tr>\n  <th [[0]]="[[1]]">Saturday</th>\n  <td>8:00 Donuts</td>\n</tr>\n<tr>\n  <td>10:00 Sponge cake</td>\n</tr>'],
    [["rowspan"], ["2"]],
  ),
  build(
    "html-span-07",
    [
      ["Baris total yang berantakan", "A messy total row"],
      ["Tabel ini punya tiga kolom, tapi baris Total melebar sampai lima. Buat `Total` selebar dua kolom, dan sisakan satu sel berisi `68`.", "This table has three columns, but the Total row takes five. Make `Total` two columns wide and keep one cell with `68`."],
      ["Angka `colspan` ditambah jumlah sel lain harus sama dengan tiga.", "The `colspan` plus the other cells must add up to three."],
      ["Dua ditambah satu sama dengan tiga, jadi baris itu kembali lurus.", "Two plus one is three, so the row lines up again."],
    ],
    '<table>\n  <tr><th>Menu</th><th>Item</th><th>Rp</th></tr>\n  <tr><td>Donat</td><td>6</td><td>30</td></tr>\n  <tr><td>Bolu</td><td>1</td><td>38</td></tr>\n  <tr><th colspan="3">Total</th><td></td><td>68</td></tr>\n</table>\n',
    '<table>\n  <tr><th>Menu</th><th>Item</th><th>Rp</th></tr>\n  <tr><td>Donat</td><td>6</td><td>30</td></tr>\n  <tr><td>Bolu</td><td>1</td><td>38</td></tr>\n  <tr><th colspan="2">Total</th><td>68</td></tr>\n</table>\n',
    [
      [["`Total` selebar dua kolom", "`Total` is two columns wide"], { selector: "tr:last-child > th", attr: { colspan: "2" }, text: "Total" }],
      [["Baris Total punya satu sel isi", "The Total row has one data cell"], { selector: "tr:last-child > td", count: 1 }],
      [["Isinya `68`", "It says `68`"], { selector: "tr:last-child > td", text: "68" }],
    ],
  ),
];
