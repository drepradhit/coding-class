import type { Exercise } from "@/lib/exercise";
import { ask as quiz } from "@/lib/exercise-pack";
import { box, button, canvas, text, type Both } from "../uiux/lab";

const photo: Both = ["Foto", "Photo"];
const title: Both = ["Judul", "Title"];
const price: Both = ["Harga", "Price"];
const buy: Both = ["Tombol beli", "Buy button"];
const cake: Both = ["Kue Cokelat", "Chocolate Cake"];
const beli: Both = ["Beli", "Buy"];

export const uiux: Exercise[] = [
  // Basics
  canvas(
    "uiux-apa-04",
    {
      title: ["Kenalan dengan canvas", "Meet the canvas"],
      prompt: ["Halaman kue ini belum selesai. Rapikan judulnya, lalu tambahkan tombol `Beli` sampai sama dengan contoh.", "This cake page is unfinished. Fix the title, then add a `Buy` button until it matches the example."],
      hint: ["Kerjakan satu elemen dulu, baru yang berikutnya.", "Finish one element before you start the next."],
      explain: ["Letak, tulisan, ukuran, dan warna yang kamu ubah adalah UI. Orang yang jadi lebih mudah membeli adalah hasil UX-nya.", "The place, words, size and color you changed are UI. A purchase that got easier is the UX result."],
    },
    { w: 320, h: 304, fill: "white" },
    [
      box("foto", photo, { x: 16, y: 16, w: 288, h: 112, fill: "sky", radius: 8 }),
      text("judul", title, cake, { x: 16, y: 144, w: 240, size: 24, bold: true }),
      text("harga", price, ["Rp45.000", "$5"], { x: 16, y: 184, w: 160, color: "slate" }),
      button("beli", buy, beli, { x: 16, y: 232, w: 288, fill: "green" }),
    ],
    { foto: {}, judul: { x: 56 }, harga: {} },
    [
      [["Geser `Judul` ke kiri sampai rata dengan tepi `Foto`.", "Move the `Title` left until it lines up with the edge of the `Photo`."], [{ align: ["foto", "judul"], edge: "left" }], ["Tepi kiri foto ada di 16px.", "The left edge of the photo is at 16px."], "move"],
      [["Tambahkan tombol bertulisan `Beli` di bawah harga.", "Add a button that says `Buy` under the price."], [{ layer: "beli", only: ["text", "x", "y"] }], ["Tombolnya belum ada, jadi harus dibuat dulu.", "The button does not exist yet, so create it first."], "add"],
      [["Lebarkan tombolnya sampai selebar foto.", "Make the button as wide as the photo."], [{ layer: "beli", only: ["w"] }], ["Yang berubah hanya lebarnya. Tinggi dan letaknya tetap.", "Only the width changes. Height and place stay the same."], "size"],
      [["Ganti warna isi tombol menjadi hijau.", "Change the button's fill color to green."], [{ layer: "beli", only: ["fill"] }], ["Warna teksnya tetap putih.", "The text color stays white."], "color"],
    ],
  ),
  quiz("uiux-apa-05", ["UI atau UX?", "UI or UX?"], ["Tombol bayar sudah cantik, tapi pembeli harus melewati tujuh halaman sebelum bisa menekannya. Bagian mana yang bermasalah?", "The pay button looks great, but shoppers must pass seven pages before they can press it. Which part has the problem?"], ["Tanyakan: ini soal tampilan, atau soal pengalaman dari awal sampai selesai?", "Ask: is this about looks, or about the experience from start to finish?"], [
    [["UX, karena jalannya terlalu panjang", "UX, because the path is too long"], ["Betul. Tampilan tombolnya tidak bermasalah, perjalanannya yang melelahkan.", "Right. The button looks fine; the journey is tiring."]],
    [["UI, karena tombolnya ada di halaman terakhir", "UI, because the button is on the last page"], ["Letak di alur adalah urusan pengalaman, bukan gaya tombol.", "Its place in the flow is about the experience, not the button's style."]],
    [["UI, karena tujuh halaman butuh banyak gambar", "UI, because seven pages need many images"], ["Jumlah gambar tidak menjelaskan kenapa pembeli lelah.", "The number of images does not explain why shoppers get tired."]],
    [["Tidak ada, karena tombolnya bisa ditekan", "Neither, because the button works"], ["Berfungsi belum tentu mudah dipakai.", "Working is not the same as easy to use."]],
  ]),

  canvas(
    "uiux-proses-04",
    {
      title: ["Perbaiki desain dari hasil uji", "Improve a design from test results"],
      prompt: ["Lima orang mencoba halaman ini. Tiga tidak menemukan tombolnya, dan dua mengira `Lanjut` berarti belanja lagi. Perbaiki tombolnya.", "Five people tried this page. Three did not find the button, and two thought `Continue` meant more shopping. Fix the button."],
      hint: ["Setiap langkah menjawab satu temuan dari uji coba.", "Each step answers one finding from the test."],
      explain: ["Kamu mengubah desain karena ada bukti, lalu mengujinya lagi. Itulah satu putaran proses desain.", "You changed the design because of evidence, then you test again. That is one round of the design process."],
    },
    { w: 320, h: 400, fill: "white" },
    [
      text("judul", title, ["Pesananmu", "Your order"], { x: 16, y: 16, w: 240, size: 24, bold: true }),
      text("isi", ["Isi pesanan", "Order items"], ["2 kue cokelat", "2 chocolate cakes"], { x: 16, y: 64, w: 240 }),
      text("total", ["Total", "Total"], ["Rp90.000", "$10"], { x: 16, y: 96, w: 160, size: 20, bold: true }),
      button("bayar", ["Tombol bayar", "Pay button"], ["Bayar sekarang", "Pay now"], { x: 16, y: 152, w: 288 }),
    ],
    { judul: {}, isi: {}, total: {}, bayar: { y: 336, w: 144, h: 24, fill: "silver", text: ["Lanjut", "Continue"] } },
    [
      [["Ganti tulisan tombol menjadi `Bayar sekarang`, supaya orang tahu apa yang akan terjadi.", "Change the button text to `Pay now`, so people know what will happen."], [{ layer: "bayar", only: ["text"] }], ["Ini menjawab dua orang yang salah mengira.", "This answers the two people who misread it."], "words"],
      [["Ganti warna isi tombol dari abu menjadi biru, supaya terlihat aktif.", "Change the button's fill from gray to blue, so it looks active."], [{ layer: "bayar", only: ["fill"] }], ["Abu sering terbaca sebagai tombol yang mati.", "Gray often reads as a disabled button."], "color"],
      [["Besarkan tombolnya: lebar 288px dan tinggi 48px.", "Make the button bigger: 288px wide and 48px high."], [{ layer: "bayar", only: ["w", "h"] }], ["Jari butuh sasaran yang cukup besar.", "Fingers need a target that is big enough."], "size"],
      [["Naikkan tombolnya sampai berjarak 24px di bawah `Total`.", "Move the button up until it sits 24px below the `Total`."], [{ gap: ["total", "bayar"], px: 24 }], ["Yang berkaitan harus berdekatan.", "Related things belong close together."], "move"],
    ],
  ),
  quiz("uiux-proses-05", ["Setelah uji coba", "After the test"], ["Kamu sudah memperbaiki tombol berdasarkan uji coba. Apa langkah berikutnya?", "You fixed the button based on a test. What comes next?"], ["Dari mana kamu tahu perbaikannya berhasil?", "How would you know the fix worked?"], [
    [["Uji lagi dengan orang yang belum pernah melihatnya", "Test again with people who have not seen it"], ["Betul. Tanpa uji ulang, perbaikanmu masih tebakan.", "Right. Without another test, your fix is still a guess."]],
    [["Ganti semua warna supaya terasa baru", "Change every color so it feels new"], ["Tidak ada temuan yang meminta itu.", "No finding asked for that."]],
    [["Selesai, karena masalahnya sudah diperbaiki", "Done, because the problem is fixed"], ["Kamu belum tahu apakah benar-benar beres.", "You do not know yet whether it really is."]],
    [["Minta pendapat teman satu tim saja", "Ask only your teammates"], ["Mereka sudah tahu jawabannya, jadi sulit melihat kebingungan pengguna.", "They already know the answers, so they rarely see what confuses users."]],
  ]),

  canvas(
    "uiux-riset-04",
    {
      title: ["Kelompokkan catatan wawancara", "Group interview notes"],
      prompt: ["Empat catatan ini datang dari wawancara pembeli, tapi masih tercampur. Kelompokkan per topik, lalu tulis satu temuan.", "These four notes come from shopper interviews, but they are mixed up. Group them by topic, then write one finding."],
      hint: ["Baca semua catatan dulu sebelum memindahkan apa pun.", "Read every note before you move anything."],
      explain: ["Dua orang menyebut ongkir. Pola yang berulang seperti ini lebih kuat daripada satu komentar yang keras.", "Two people mentioned delivery cost. A repeated pattern like this is stronger than one loud comment."],
    },
    { w: 320, h: 304, fill: "mist" },
    [
      text("h1", ["Topik ongkir", "Delivery topic"], ["Ongkir", "Delivery"], { x: 16, y: 16, w: 136, size: 20, bold: true }),
      text("h2", ["Topik bayar", "Payment topic"], ["Bayar", "Payment"], { x: 168, y: 16, w: 136, size: 20, bold: true }),
      button("n1", ["Catatan ongkir mahal", "Note: too expensive"], ["Ongkir mahal", "Delivery costs a lot"], { x: 16, y: 56, w: 136, h: 64, fill: "yellow", color: "ink", radius: 0 }),
      button("n2", ["Catatan ongkir telat", "Note: shown too late"], ["Ongkir baru muncul di akhir", "Fee shows at the end"], { x: 16, y: 136, w: 136, h: 64, fill: "yellow", color: "ink", radius: 0 }),
      button("n3", ["Catatan QRIS", "Note: bank transfer"], ["Mau bayar pakai QRIS", "Wants bank transfer"], { x: 168, y: 56, w: 136, h: 64, fill: "yellow", color: "ink", radius: 0 }),
      button("n4", ["Catatan kartu", "Note: card"], ["Takut isi nomor kartu", "Afraid to type a card"], { x: 168, y: 136, w: 136, h: 64, fill: "yellow", color: "ink", radius: 0 }),
      text("temuan", ["Temuan", "Finding"], ["Tampilkan ongkir sejak awal", "Show delivery cost early"], { x: 16, y: 224, w: 288, bold: true }),
    ],
    { h1: {}, h2: {}, n1: { x: 168, y: 136 }, n2: { x: 168, y: 64 }, n3: { x: 16, y: 56 }, n4: { x: 16, y: 144 } },
    [
      [["Pindahkan dua catatan tentang ongkir ke kolom `Ongkir`.", "Move the two notes about delivery into the `Delivery` column."], [{ layer: "n1", only: ["x"] }, { layer: "n2", only: ["x"] }], ["Kolom `Ongkir` mulai di 16px dari kiri.", "The `Delivery` column starts 16px from the left."], "move"],
      [["Pindahkan dua catatan lainnya ke kolom `Bayar`.", "Move the other two notes into the `Payment` column."], [{ layer: "n3", only: ["x"] }, { layer: "n4", only: ["x"] }], ["Kolom `Bayar` mulai di 168px dari kiri.", "The `Payment` column starts 168px from the left."], "move"],
      [["Rapikan urutan dan jaraknya seperti contoh.", "Tidy the order and spacing like the example."], [{ layer: "n1", only: ["y"] }, { layer: "n2", only: ["y"] }, { layer: "n3", only: ["y"] }, { layer: "n4", only: ["y"] }], ["Baris pertama di 56px, baris kedua di 136px dari atas.", "The first row sits at 56px and the second at 136px from the top."], "move"],
      [["Tambahkan teks temuan: `Tampilkan ongkir sejak awal`.", "Add the finding as text: `Show delivery cost early`."], [{ layer: "temuan", only: ["text", "x", "y"] }], ["Temuan ditulis di bawah semua catatan.", "The finding goes below all the notes."], "add"],
    ],
  ),
  quiz("uiux-riset-05", ["Pertanyaan yang tidak menggiring", "A question that does not lead"], ["Kamu ingin tahu kenapa orang batal membeli. Pertanyaan mana yang paling berguna?", "You want to know why people give up on buying. Which question helps most?"], ["Pilih yang meminta cerita nyata, bukan persetujuan.", "Choose the one that asks for a real story, not agreement."], [
    [["\"Ceritakan terakhir kali kamu batal membeli secara online.\"", "\"Tell me about the last time you gave up on an online purchase.\""], ["Betul. Kamu mendapat kejadian nyata, bukan pendapat.", "Right. You get a real event, not an opinion."]],
    [["\"Ongkirnya kemahalan, ya?\"", "\"The delivery fee is too high, isn't it?\""], ["Ini sudah berisi jawaban, jadi orang cenderung setuju.", "It already holds the answer, so people tend to agree."]],
    [["\"Apakah kamu suka desain baru kami?\"", "\"Do you like our new design?\""], ["Orang sering menjawab sopan, dan ini tidak menjelaskan kenapa mereka batal.", "People often answer politely, and it does not explain why they left."]],
    [["\"Apakah kamu akan membeli kalau ada diskon?\"", "\"Would you buy if there was a discount?\""], ["Orang buruk dalam menebak perilakunya sendiri.", "People are bad at predicting their own behavior."]],
  ]),

  // Planning
  canvas(
    "uiux-persona-04",
    {
      title: ["Susun user flow pesan kue", "Build the flow for ordering a cake"],
      prompt: ["Alur Rani memesan kue masih berantakan dan kurang satu langkah. Susun dari atas ke bawah seperti contoh.", "Rani's path to ordering a cake is out of order and misses a step. Arrange it from top to bottom like the example."],
      hint: ["Bayangkan kamu Rani. Apa yang harus terjadi sebelum bisa membayar?", "Imagine you are Rani. What must happen before you can pay?"],
      explain: ["Alur ini menjadi daftar layar yang harus didesain: satu kotak, satu layar.", "This flow becomes the list of screens to design: one box, one screen."],
    },
    { w: 320, h: 400, fill: "white" },
    (
      [
        ["buka", ["Buka toko", "Open shop"], "sky", "ink"],
        ["pilih", ["Pilih kue", "Pick a cake"], "sky", "ink"],
        ["alamat", ["Isi alamat", "Add address"], "sky", "ink"],
        ["bayar", ["Bayar", "Pay"], "sky", "ink"],
        ["selesai", ["Selesai", "Done"], "green", "white"],
      ] as const
    ).map(([id, words, fill, color], i) => button(id, words, words, { x: 88, y: 16 + i * 80, w: 144, fill, color })),
    { buka: {}, pilih: { y: 176 }, bayar: {}, selesai: { x: 16, fill: "sky", color: "ink" } },
    [
      [["Pindahkan `Pilih kue` tepat setelah `Buka toko`, dengan jarak 32px.", "Move `Pick a cake` right after `Open shop`, 32px below it."], [{ gap: ["buka", "pilih"], px: 32 }], ["Orang memilih kue segera setelah membuka toko.", "People pick a cake right after they open the shop."], "move"],
      [["Tambahkan langkah yang hilang: `Isi alamat`, di antara `Pilih kue` dan `Bayar`.", "Add the missing step, `Add address`, between `Pick a cake` and `Pay`."], [{ layer: "alamat", only: ["text", "x", "y"] }], ["Pakai alat Tombol, karena bisa berisi tulisan.", "Use the Button tool, because it can hold text."], "add"],
      [["Samakan warna langkah baru itu dengan langkah lainnya.", "Give the new step the same colors as the other steps."], [{ layer: "alamat", only: ["fill", "color"] }], ["Isinya biru muda, teksnya hitam.", "The fill is light blue and the text is black."], "color"],
      [["Sejajarkan `Selesai` dengan langkah lain dan beri warna hijau dengan teks putih.", "Line `Done` up with the other steps and make it green with white text."], [{ align: ["buka", "selesai"], edge: "center" }, { layer: "selesai", only: ["fill", "color"] }], ["Warna yang berbeda menandai akhir alur.", "A different color marks the end of the flow."], "move"],
    ],
  ),
  quiz("uiux-persona-05", ["Persona yang berguna", "A useful persona"], ["Mana persona yang paling membantu kamu mendesain halaman pesan kue?", "Which persona helps you most when you design the cake order page?"], ["Cari yang memengaruhi keputusan desain.", "Look for the one that changes a design decision."], [
    [["Rani memesan dari HP di kereta dan butuh selesai dalam dua menit", "Rani orders on her phone in the train and must finish in two minutes"], ["Betul. Dari sini kamu tahu alurnya harus pendek dan tombolnya mudah dijangkau.", "Right. It tells you the flow must be short and the buttons easy to reach."]],
    [["Rani, 27 tahun, suka warna ungu dan kucing", "Rani, 27, loves purple and cats"], ["Lucu, tapi tidak membantu memutuskan apa pun di halaman pesan.", "Charming, but it does not help you decide anything on the order page."]],
    [["Semua orang yang suka kue", "Everyone who likes cake"], ["Kalau penggunanya semua orang, kamu tidak punya arah.", "If the user is everyone, you have no direction."]],
    [["Pengguna yang ingin aplikasi modern dan keren", "Users who want a modern, cool app"], ["Ini keinginan tim, bukan kebutuhan pengguna.", "That is the team's wish, not a user's need."]],
  ]),

  canvas(
    "uiux-ia-04",
    {
      title: ["Rapikan menu toko", "Sort the shop menu"],
      prompt: ["Isi menu ini tercampur dan salah satu judulnya kabur. Kelompokkan supaya orang bisa menebak letaknya.", "This menu is mixed up and one heading is vague. Group it so people can guess where things are."],
      hint: ["Tanyakan untuk setiap isi: ini soal belanja, atau soal akunku?", "Ask for each item: is this about shopping, or about my account?"],
      explain: ["Judul kelompok yang jelas membuat orang bisa menebak isinya sebelum membuka.", "Clear group headings let people guess what is inside before they open it."],
    },
    { w: 320, h: 264, fill: "white" },
    [
      text("belanja", ["Judul belanja", "Shopping heading"], ["Belanja", "Shopping"], { x: 16, y: 16, w: 200, size: 20, bold: true }),
      text("kue", ["Kue", "Cakes"], ["Kue", "Cakes"], { x: 16, y: 56, w: 200 }),
      text("keranjang", ["Keranjang", "Cart"], ["Keranjang", "Cart"], { x: 16, y: 88, w: 200 }),
      text("akun", ["Judul akun", "Account heading"], ["Akun", "Account"], { x: 16, y: 144, w: 200, size: 20, bold: true }),
      text("pesanan", ["Pesanan saya", "My orders"], ["Pesanan saya", "My orders"], { x: 16, y: 184, w: 200 }),
      text("alamat", ["Alamat", "Addresses"], ["Alamat", "Addresses"], { x: 16, y: 216, w: 200 }),
    ],
    { belanja: {}, kue: {}, keranjang: { y: 216 }, akun: { y: 128, size: 16, h: 24, bold: false, text: ["Lainnya", "Other"] }, pesanan: {}, alamat: { y: 88 } },
    [
      [["Tukar letak `Keranjang` dan `Alamat`, supaya masing-masing ada di kelompok yang benar.", "Swap `Cart` and `Addresses`, so each one is in the right group."], [{ layer: "keranjang", only: ["y"] }, { layer: "alamat", only: ["y"] }], ["Keranjang dipakai saat belanja. Alamat disimpan di akun.", "A cart is for shopping. An address is saved in an account."], "move"],
      [["Ganti judul `Lainnya` menjadi `Akun`.", "Rename the heading `Other` to `Account`."], [{ layer: "akun", only: ["text"] }], ["`Lainnya` tidak memberi tahu apa isinya.", "`Other` says nothing about what is inside."], "words"],
      [["Samakan gaya judul itu dengan judul `Belanja`: 20px dan tebal.", "Give that heading the same style as `Shopping`: 20px and bold."], [{ layer: "akun", only: ["size", "bold"] }], ["Judul harus terlihat berbeda dari isinya.", "A heading must look different from its items."], "letter"],
      [["Beri jarak 32px antara `Keranjang` dan judul `Akun`.", "Leave 32px between `Cart` and the `Account` heading."], [{ gap: ["keranjang", "akun"], px: 32 }], ["Jarak yang lebih lebar menandai kelompok baru.", "A wider gap marks a new group."], "move"],
    ],
  ),
  quiz("uiux-ia-05", ["Card sorting", "Card sorting"], ["Tim berdebat apakah `Alamat` masuk `Akun` atau `Pengiriman`. Cara tercepat untuk memutuskan?", "The team argues whether `Addresses` belongs in `Account` or `Delivery`. What settles it fastest?"], ["Siapa yang nanti mencari menu itu?", "Who will look for that menu item?"], [
    [["Minta beberapa pengguna mengelompokkan kartunya", "Ask a few users to sort the cards"], ["Betul. Letak yang dipilih kebanyakan orang adalah tempat mereka akan mencari.", "Right. Where most people put it is where they will look for it."]],
    [["Ikuti pendapat orang paling senior", "Follow the most senior person"], ["Jabatan tidak menunjukkan di mana pengguna akan mencari.", "A job title does not show where users will look."]],
    [["Taruh di keduanya dan di beranda juga", "Put it in both, and on the home page too"], ["Menu jadi penuh dan orang ragu mana yang benar.", "The menu gets crowded and people wonder which one is right."]],
    [["Urutkan semua menu menurut abjad", "Sort the whole menu alphabetically"], ["Urutan abjad hanya membantu kalau orang tahu nama persisnya.", "Alphabetical order only helps people who know the exact name."]],
  ]),

  canvas(
    "uiux-wireframe-04",
    {
      title: ["Gambar wireframe halaman kue", "Draw a wireframe of the cake page"],
      prompt: ["Canvasnya kosong. Gambar kerangka halaman kue dari nol, hanya dengan warna abu.", "The canvas is empty. Draw the skeleton of a cake page from scratch, in gray only."],
      hint: ["Mulai dari bagian terbesar, lalu turun ke yang kecil.", "Start with the biggest part, then work down to the small ones."],
      explain: ["Tanpa warna dan foto asli, orang membahas susunan dan isinya. Itulah gunanya wireframe.", "Without color and real photos, people discuss layout and content. That is what a wireframe is for."],
    },
    { w: 320, h: 384, fill: "white" },
    [
      box("foto", ["Tempat foto", "Photo area"], { x: 16, y: 16, w: 288, h: 160, fill: "silver" }),
      text("nama", ["Nama kue", "Cake name"], ["Nama kue", "Cake name"], { x: 16, y: 192, w: 144, size: 24 }),
      text("harga", price, price, { x: 16, y: 232, w: 144 }),
      button("beli", buy, beli, { x: 16, y: 320, w: 288, fill: "slate" }),
    ],
    {},
    [
      [["Buat kotak untuk foto: 16px dari kiri dan atas, lebar 288px, tinggi 160px.", "Create a box for the photo: 16px from the left and top, 288px wide, 160px high."], [{ layer: "foto", only: ["x", "y", "w", "h"] }], ["Kotak kosong cukup untuk menandai tempat foto.", "An empty box is enough to mark where the photo goes."], "add"],
      [["Beri kotak itu warna isi abu muda.", "Give that box a light gray fill."], [{ layer: "foto", only: ["fill"] }], ["Wireframe hanya memakai abu supaya orang tidak membahas warna.", "A wireframe uses gray only, so nobody starts to discuss color."], "color"],
      [["Tambahkan teks `Nama kue` berukuran 24px di bawah foto.", "Add the text `Cake name` at 24px below the photo."], [{ layer: "nama", only: ["text", "x", "y", "size"] }], ["Jaraknya 16px dari bawah foto.", "It sits 16px below the photo."], "add"],
      [["Tambahkan teks `Harga` di bawah nama kue.", "Add the text `Price` below the cake name."], [{ layer: "harga", only: ["text", "x", "y"] }], ["Ukurannya tetap 16px, lebih kecil dari nama kue.", "It stays 16px, smaller than the cake name."], "add"],
      [["Tambahkan tombol `Beli` selebar foto di bagian bawah, dengan isi abu tua.", "Add a `Buy` button as wide as the photo near the bottom, with a dark gray fill."], [{ layer: "beli", only: ["text", "x", "y", "w", "fill"] }], ["Tombol di bawah mudah dijangkau ibu jari.", "A button near the bottom is easy to reach with a thumb."], "add"],
    ],
  ),
  quiz("uiux-wireframe-05", ["Kapan pakai wireframe", "When to use a wireframe"], ["Klien melihat wireframe dan bertanya, \"Kok abu-abu semua?\" Jawaban mana yang paling tepat?", "A client sees your wireframe and asks, \"Why is it all gray?\" Which answer fits best?"], ["Apa yang ingin kamu sepakati lebih dulu?", "What do you want to agree on first?"], [
    [["Kita sepakati dulu isi dan susunannya, karena itu paling murah diubah sekarang", "We agree on content and layout first, because that is cheapest to change now"], ["Betul. Warna datang setelah susunannya disetujui.", "Right. Color comes after the layout is agreed."]],
    [["Desain akhirnya memang akan abu-abu", "The final design will be gray"], ["Wireframe bukan tampilan akhir.", "A wireframe is not the final look."]],
    [["Aplikasinya belum mendukung warna", "The app does not support color yet"], ["Ini tidak ada hubungannya dengan kemampuan alat.", "This has nothing to do with what the tool can do."]],
    [["Supaya terlihat lebih modern", "To make it look more modern"], ["Tujuannya membatasi pembahasan, bukan gaya.", "The point is to limit the discussion, not to set a style."]],
  ]),

  // Visual basics
  canvas(
    "uiux-hierarki-04",
    {
      title: ["Beri urutan pada halaman kue", "Give the cake page an order"],
      prompt: ["Semua tulisan di sini sama besar, jadi mata bingung mulai dari mana. Buat urutannya jelas: judul, harga, lalu keterangan.", "All the text here is the same size, so the eye does not know where to start. Make the order clear: title, price, then description."],
      hint: ["Yang terpenting paling besar, yang pendukung paling tenang.", "The most important is biggest, the supporting text is quietest."],
      explain: ["Ukuran, tebal, dan warna bekerja sama. Kamu tidak perlu membuat semuanya besar.", "Size, weight and color work together. You do not need to make everything big."],
    },
    { w: 320, h: 208, fill: "white" },
    [
      text("judul", title, cake, { x: 16, y: 16, w: 288, size: 32, bold: true }),
      text("harga", price, ["Rp45.000", "$5"], { x: 16, y: 64, w: 288, size: 20, bold: true }),
      text("ket", ["Keterangan", "Description"], ["Cokelat pekat, isi 8 potong", "Rich chocolate, 8 slices"], { x: 16, y: 104, w: 288, color: "slate" }),
      button("beli", buy, beli, { x: 16, y: 144, w: 288 }),
    ],
    { judul: { size: 16, h: 24, bold: false }, harga: { size: 16, h: 24, bold: false }, ket: { color: "ink" }, beli: { fill: "mist", color: "ink" } },
    [
      [["Jadikan `Judul` 32px dan tebal. Itu dua kali ukuran keterangan.", "Make the `Title` 32px and bold. That is twice the size of the description."], [{ layer: "judul", only: ["size", "bold"] }], ["Judul adalah hal pertama yang harus terbaca.", "The title is the first thing people should read."], "letter"],
      [["Jadikan `Harga` 20px dan tebal.", "Make the `Price` 20px and bold."], [{ layer: "harga", only: ["size", "bold"] }], ["Harga penting, tapi tidak lebih penting dari judul.", "The price matters, but not more than the title."], "letter"],
      [["Tenangkan `Keterangan` dengan warna abu tua.", "Quiet the `Description` with dark gray."], [{ layer: "ket", only: ["color"] }], ["Ukurannya tetap. Hanya warnanya yang mundur.", "Its size stays. Only the color steps back."], "color"],
      [["Buat `Tombol beli` menonjol: isi biru, teks putih.", "Make the `Buy button` stand out: blue fill, white text."], [{ layer: "beli", only: ["fill", "color"] }], ["Hanya satu elemen di layar ini yang berwarna kuat.", "Only one element on this screen gets a strong color."], "color"],
    ],
  ),
  quiz("uiux-hierarki-05", ["Semua ingin menonjol", "Everything wants attention"], ["Sebuah layar punya judul besar, harga besar, dan tiga tombol berwarna terang. Apa akibatnya?", "A screen has a big title, a big price and three bright buttons. What happens?"], ["Coba tentukan mana yang kamu lihat pertama.", "Try to say which one you see first."], [
    [["Tidak ada yang menonjol, karena semuanya sama kuat", "Nothing stands out, because everything is equally strong"], ["Betul. Penekanan hanya terasa kalau yang lain lebih tenang.", "Right. Emphasis only works when the rest is quieter."]],
    [["Semua akan dibaca dengan teliti", "People will read everything carefully"], ["Orang memindai layar, bukan membaca semuanya.", "People scan a screen, they do not read all of it."]],
    [["Tombolnya jadi lebih cepat ditekan", "The buttons get pressed faster"], ["Orang justru berhenti untuk memilih di antara tiga.", "People stop to choose between the three."]],
    [["Layarnya otomatis lebih mudah diakses", "The screen becomes more accessible"], ["Besar dan terang belum tentu jelas urutannya.", "Big and bright does not make the order clear."]],
  ]),

  canvas(
    "uiux-grid-04",
    {
      title: ["Susun katalog dua kolom", "Lay out a two-column catalog"],
      prompt: ["Katalog ini baru punya dua kartu, dan yang kedua meleset. Lengkapi menjadi grid dua kolom dengan tepi dan jarak 16px.", "This catalog has only two cards, and the second is off. Complete a two-column grid with 16px margins and gaps."],
      hint: ["Lebar kartu: (320 - 16 - 16 - 16) / 2 = 136.", "Card width: (320 - 16 - 16 - 16) / 2 = 136."],
      explain: ["Angka 136 tidak ditebak. Lebar layar dikurangi tepi dan jarak, lalu dibagi jumlah kolom.", "The 136 is not a guess. Take the screen width, subtract margins and gaps, then divide by the columns."],
    },
    { w: 320, h: 360, fill: "white" },
    [
      text("judul", title, ["Semua kue", "All cakes"], { x: 16, y: 16, w: 200, size: 24, bold: true }),
      box("k1", ["Kartu 1", "Card 1"], { x: 16, y: 56, w: 136, h: 136, fill: "sky", radius: 8 }),
      box("k2", ["Kartu 2", "Card 2"], { x: 168, y: 56, w: 136, h: 136, fill: "sky", radius: 8 }),
      box("k3", ["Kartu 3", "Card 3"], { x: 16, y: 208, w: 136, h: 136, fill: "sky", radius: 8 }),
      box("k4", ["Kartu 4", "Card 4"], { x: 168, y: 208, w: 136, h: 136, fill: "sky", radius: 8 }),
    ],
    { judul: {}, k1: {}, k2: { x: 184, y: 72, w: 112 } },
    [
      [["Betulkan `Kartu 2`: 168px dari kiri, 56px dari atas, lebar 136px.", "Fix `Card 2`: 168px from the left, 56px from the top, 136px wide."], [{ layer: "k2", only: ["x", "y", "w"] }], ["Kartu 1 berakhir di 152px. Tambah jarak 16px, jadi 168px.", "Card 1 ends at 152px. Add a 16px gap and you get 168px."], "move"],
      [["Tambahkan `Kartu 3` di bawah kartu 1, ukuran 136 × 136px.", "Add `Card 3` below card 1, 136 × 136px."], [{ layer: "k3", only: ["x", "y", "w", "h"] }], ["Baris pertama berakhir di 192px. Tambah 16px.", "The first row ends at 192px. Add 16px."], "add"],
      [["Tambahkan `Kartu 4` di sebelah kanannya.", "Add `Card 4` to the right of it."], [{ layer: "k4", only: ["x", "y", "w", "h"] }], ["Jarak kirinya sama dengan kartu 2, jarak atasnya sama dengan kartu 3.", "Its left matches card 2 and its top matches card 3."], "add"],
      [["Samakan warna dan sudut kedua kartu baru: biru muda, sudut 8px.", "Match the two new cards: light blue with 8px corners."], [{ layer: "k3", only: ["fill", "radius"] }, { layer: "k4", only: ["fill", "radius"] }], ["Isi kolom boleh berbeda, bentuk kartunya jangan.", "The content may differ, the card shape should not."], "color"],
    ],
  ),
  quiz("uiux-grid-05", ["Hitung lebar kolom", "Work out a column width"], ["Layar 360px, tepi kiri dan kanan 16px, dua kolom dengan jarak 8px. Berapa lebar satu kolom?", "The screen is 360px, the left and right margins are 16px, and two columns have an 8px gap. How wide is one column?"], ["Kurangi dulu semua ruang kosong, baru dibagi dua.", "Subtract all the empty space first, then divide by two."], [
    [["160px", "160px"], ["Betul. 360 - 32 - 8 = 320, dibagi 2 menjadi 160.", "Right. 360 - 32 - 8 = 320, and half of that is 160."]],
    [["180px", "180px"], ["Itu 360 dibagi 2, tanpa menghitung tepi dan jarak.", "That is 360 divided by 2, without margins and gaps."]],
    [["164px", "164px"], ["Tepinya sudah dihitung, tapi jarak antar kolomnya belum.", "The margins are counted, but the gap between columns is not."]],
    [["152px", "152px"], ["Tepinya terhitung terlalu banyak. Tepi hanya ada di kiri dan kanan layar.", "Too much margin was subtracted. Margins exist only at the screen's left and right."]],
  ]),

  canvas(
    "uiux-spasi-04",
    {
      title: ["Rapikan jarak daftar kue", "Fix the spacing of a cake list"],
      prompt: ["Harga di daftar ini menjauh dari nama kuenya. Pakai dua jarak saja: 8px di dalam kelompok, 32px antar kelompok.", "The prices in this list drift away from their cakes. Use only two gaps: 8px inside a group, 32px between groups."],
      hint: ["Kerjakan dari atas ke bawah.", "Work from top to bottom."],
      explain: ["Tanpa garis pun orang tahu mana yang satu kelompok, karena jaraknya sudah bercerita.", "People see what belongs together even without lines, because the spacing says so."],
    },
    { w: 320, h: 272, fill: "white" },
    [
      text("nama1", ["Nama kue 1", "Cake name 1"], cake, { x: 16, y: 16, w: 240, size: 20, bold: true }),
      text("harga1", ["Harga 1", "Price 1"], ["Rp45.000", "$5"], { x: 16, y: 56, w: 160 }),
      text("nama2", ["Nama kue 2", "Cake name 2"], ["Kue Keju", "Cheesecake"], { x: 16, y: 112, w: 240, size: 20, bold: true }),
      text("harga2", ["Harga 2", "Price 2"], ["Rp52.000", "$6"], { x: 16, y: 152, w: 160 }),
      button("beli", ["Tombol lihat", "View button"], ["Lihat semua", "See all"], { x: 16, y: 208, w: 288 }),
    ],
    { nama1: {}, harga1: { y: 72 }, nama2: { x: 32, y: 96 }, harga2: { x: 32, y: 168 }, beli: { y: 200 } },
    [
      [["Dekatkan `Harga 1` ke `Nama kue 1`: jaraknya 8px.", "Bring `Price 1` close to `Cake name 1`: an 8px gap."], [{ gap: ["nama1", "harga1"], px: 8 }], ["Harga itu milik kue di atasnya.", "That price belongs to the cake above it."], "move"],
      [["Jauhkan `Nama kue 2` dari `Harga 1`: jaraknya 32px.", "Move `Cake name 2` away from `Price 1`: a 32px gap."], [{ gap: ["harga1", "nama2"], px: 32 }], ["Di sini kelompok baru dimulai.", "A new group starts here."], "move"],
      [["Beri jarak yang sama di kelompok kedua: `Harga 2` 8px di bawah namanya.", "Use the same gap in the second group: `Price 2` 8px below its name."], [{ gap: ["nama2", "harga2"], px: 8 }], ["Pola yang sama dipakai lagi, bukan angka baru.", "Repeat the pattern instead of using a new number."], "move"],
      [["Sejajarkan semua tepi kiri, lalu beri 32px antara `Harga 2` dan tombol.", "Line up every left edge, then leave 32px between `Price 2` and the button."], [{ align: ["nama1", "harga1", "nama2", "harga2", "beli"], edge: "left" }, { gap: ["harga2", "beli"], px: 32 }], ["Semua tepi kiri ada di 16px.", "Every left edge sits at 16px."], "move"],
    ],
  ),
  quiz("uiux-spasi-05", ["Judul milik siapa?", "Whose heading is it?"], ["Jarak judul ke paragraf di atasnya 16px, dan ke paragraf di bawahnya juga 16px. Apa masalahnya?", "A heading sits 16px below one paragraph and 16px above the next. What is wrong?"], ["Yang dekat dianggap berhubungan.", "Things that are close look related."], [
    [["Judul tidak terlihat milik paragraf di bawahnya", "It does not look like it belongs to the paragraph below"], ["Betul. Beri jarak lebih besar di atas judul dan lebih kecil di bawahnya.", "Right. Use a bigger gap above the heading and a smaller one below."]],
    [["Jaraknya harus angka ganjil", "The gaps should be odd numbers"], ["Yang penting perbandingannya, bukan ganjil atau genap.", "The ratio matters, not odd or even."]],
    [["Judul harus selalu di tengah", "A heading must always be centered"], ["Meratakan tengah tidak mengubah kelompoknya.", "Centering does not change the grouping."]],
    [["Tidak ada, karena jaraknya konsisten", "Nothing, because the gaps are consistent"], ["Konsisten itu baik, tapi di sini jaraknya tidak menunjukkan kelompok.", "Consistency is good, but here the gaps do not show any groups."]],
  ]),

  canvas(
    "uiux-warna-04",
    {
      title: ["Kurangi warna halaman toko", "Cut the colors on the shop page"],
      prompt: ["Halaman ini memakai lima warna kuat sekaligus. Sisakan latar netral, teks hitam, dan satu warna aksen untuk tombol.", "This page uses five strong colors at once. Keep neutral backgrounds, black text and one accent color for the button."],
      hint: ["Netralkan yang besar dulu, baru yang kecil.", "Calm the big areas first, then the small ones."],
      explain: ["Setelah yang lain tenang, tombol biru langsung terlihat tanpa perlu dibesarkan.", "Once the rest is calm, the blue button is visible right away without being bigger."],
    },
    { w: 320, h: 272, fill: "white" },
    [
      box("kepala", ["Latar kepala", "Header background"], { x: 0, y: 0, w: 320, h: 64, fill: "mist" }),
      text("toko", ["Nama toko", "Shop name"], ["Toko Kue Rani", "Rani's Cakes"], { x: 16, y: 16, w: 240, size: 20, bold: true }),
      box("kartu", ["Kartu", "Card"], { x: 16, y: 80, w: 288, h: 104, fill: "mist", radius: 8 }),
      text("nama", ["Nama kue", "Cake name"], cake, { x: 32, y: 96, w: 240, size: 20, bold: true }),
      text("harga", price, ["Rp45.000", "$5"], { x: 32, y: 136, w: 160 }),
      button("beli", buy, beli, { x: 16, y: 208, w: 288 }),
    ],
    { kepala: { fill: "red" }, toko: { color: "yellow" }, kartu: { fill: "yellow" }, nama: { color: "red" }, harga: { color: "green" }, beli: { fill: "yellow", color: "red" } },
    [
      [["Ganti `Latar kepala` dan `Kartu` menjadi abu sangat muda.", "Change the `Header background` and the `Card` to very light gray."], [{ layer: "kepala", only: ["fill"] }, { layer: "kartu", only: ["fill"] }], ["Pilih lewat daftar elemen kalau sulit diketuk.", "Use the element list if they are hard to tap."], "color"],
      [["Jadikan semua teks hitam: `Nama toko`, `Nama kue`, dan `Harga`.", "Make all text black: `Shop name`, `Cake name` and `Price`."], [{ layer: "toko", only: ["color"] }, { layer: "nama", only: ["color"] }, { layer: "harga", only: ["color"] }], ["Ubah warna teks, bukan warna isi.", "Change the text color, not the fill."], "color"],
      [["Beri `Tombol beli` satu-satunya warna aksen: isi biru, teks putih.", "Give the `Buy button` the only accent color: blue fill, white text."], [{ layer: "beli", only: ["fill", "color"] }], ["Aksen dipakai untuk hal yang ingin kamu tekankan.", "Use the accent for the thing you want to stress."], "color"],
    ],
  ),
  quiz("uiux-warna-05", ["Warna bukan satu-satunya tanda", "Color cannot be the only sign"], ["Kolom yang salah hanya diberi latar merah muda. Siapa yang bisa melewatkannya?", "A field with an error only gets a light red background. Who can miss it?"], ["Pikirkan orang yang melihat warna dengan cara berbeda.", "Think of people who see color differently."], [
    [["Orang yang sulit membedakan warna, jadi tambahkan teks atau ikon", "People who cannot tell colors apart, so add text or an icon"], ["Betul. Tanda kedua membuat pesannya sampai ke semua orang.", "Right. A second sign gets the message to everyone."]],
    [["Tidak ada, merah selalu berarti salah", "Nobody, red always means error"], ["Tidak semua orang melihat merah dengan jelas.", "Not everyone sees red clearly."]],
    [["Hanya orang yang memakai HP lama", "Only people with old phones"], ["Ini soal penglihatan, bukan usia perangkat.", "This is about eyesight, not the age of the device."]],
    [["Orang yang memakai mode gelap, jadi hapus mode gelap", "People in dark mode, so remove dark mode"], ["Menghapus fitur tidak menyelesaikan masalahnya.", "Removing a feature does not solve the problem."]],
  ]),

  canvas(
    "uiux-tipografi-04",
    {
      title: ["Atur huruf halaman panduan", "Set the type on a help page"],
      prompt: ["Judulnya kecil, isinya sulit dibaca, dan keterangannya malah besar. Pakai tiga ukuran saja: 24, 16, dan 12px.", "The title is small, the body is hard to read and the caption is huge. Use just three sizes: 24, 16 and 12px."],
      hint: ["Setiap ukuran punya satu tugas.", "Each size has one job."],
      explain: ["Tiga ukuran sudah cukup untuk kebanyakan halaman. Teks isi 16px nyaman dibaca di HP.", "Three sizes are enough for most pages. Body text at 16px is comfortable on a phone."],
    },
    { w: 320, h: 160, fill: "white" },
    [
      text("judul", title, ["Cara memesan", "How to order"], { x: 16, y: 16, w: 288, size: 24, bold: true }),
      text("isi", ["Teks isi", "Body text"], ["Pilih kue, isi alamat, lalu bayar. Pesananmu tiba hari ini.", "Pick a cake, add your address, then pay. It arrives today."], { x: 16, y: 56, w: 288, h: 48 }),
      text("ket", ["Keterangan", "Caption"], ["Diperbarui kemarin", "Updated yesterday"], { x: 16, y: 120, w: 288, size: 12, color: "slate" }),
    ],
    { judul: { size: 14, h: 24, bold: false }, isi: { size: 12, w: 160 }, ket: { size: 24, h: 32, color: "ink" } },
    [
      [["Jadikan `Judul` 24px dan tebal.", "Make the `Title` 24px and bold."], [{ layer: "judul", only: ["size", "bold"] }], ["Judul harus langsung terlihat berbeda dari isi.", "The title should look different from the body at once."], "letter"],
      [["Naikkan `Teks isi` menjadi 16px.", "Raise the `Body text` to 16px."], [{ layer: "isi", only: ["size"] }], ["12px terlalu kecil untuk kalimat panjang.", "12px is too small for full sentences."], "letter"],
      [["Lebarkan `Teks isi` menjadi 288px supaya barisnya tidak terpotong pendek.", "Widen the `Body text` to 288px so its lines are not cut short."], [{ layer: "isi", only: ["w"] }], ["Baris yang terlalu pendek membuat mata sering melompat.", "Very short lines make the eye jump too often."], "size"],
      [["Kecilkan `Keterangan` menjadi 12px dengan warna abu tua.", "Shrink the `Caption` to 12px and make it dark gray."], [{ layer: "ket", only: ["size", "color"] }], ["Keterangan hanya pelengkap.", "A caption only supports the rest."], "letter"],
    ],
  ),
  quiz("uiux-tipografi-05", ["Terlalu banyak ukuran", "Too many sizes"], ["Halamanmu memakai huruf 13, 14, 15, 17, dan 18px. Apa langkah terbaik?", "Your page uses 13, 14, 15, 17 and 18px text. What is the best move?"], ["Bisakah orang melihat beda 14 dan 15px?", "Can people see the difference between 14 and 15px?"], [
    [["Pilih tiga ukuran yang bedanya jelas, lalu pakai terus", "Choose three clearly different sizes and stick to them"], ["Betul. Perbedaan yang tidak terlihat hanya terasa berantakan.", "Right. Differences nobody can see only feel messy."]],
    [["Tambah jenis huruf supaya bedanya terlihat", "Add typefaces so the difference shows"], ["Itu menambah kekacauan baru.", "That adds a new kind of mess."]],
    [["Jadikan semuanya 15px", "Make everything 15px"], ["Sekarang judul dan isi tidak bisa dibedakan.", "Now the title and body look the same."]],
    [["Biarkan, karena orang tidak sadar", "Leave it, because nobody notices"], ["Orang tidak bisa menyebutnya, tapi merasakannya.", "People cannot name it, but they feel it."]],
  ]),

  canvas(
    "uiux-kontras-04",
    {
      title: ["Selamatkan teks yang pudar", "Rescue faded text"],
      prompt: ["Beberapa tulisan di sini hampir hilang. Pilih warna sendiri sampai kontrasnya minimal 4.5:1. Tidak harus sama dengan contoh.", "Some text here almost disappears. Choose your own colors until the contrast is at least 4.5:1. It does not have to match the example."],
      hint: ["Teks gelap di latar terang, atau teks terang di latar gelap.", "Dark text on a light background, or light text on a dark one."],
      explain: ["Kontras dihitung, bukan dikira-kira. Angka 4.5:1 berlaku untuk teks ukuran biasa.", "Contrast is measured, not guessed. The 4.5:1 figure is for normal-size text."],
    },
    { w: 320, h: 248, fill: "white" },
    [
      text("harga", price, ["Rp45.000", "$5"], { x: 16, y: 16, w: 200, size: 20, color: "slate" }),
      text("stok", ["Info stok", "Stock info"], ["Sisa 2 kue", "2 cakes left"], { x: 16, y: 56, w: 200, color: "red" }),
      box("pita", ["Pita promo", "Promo banner"], { x: 16, y: 96, w: 288, h: 56, fill: "ink", radius: 8 }),
      text("promo", ["Teks promo", "Promo text"], ["Gratis ongkir hari ini", "Free delivery today"], { x: 32, y: 112, w: 240, color: "white" }),
      button("beli", buy, beli, { x: 16, y: 176, w: 288 }),
    ],
    { harga: { color: "silver" }, stok: { color: "rose" }, pita: {}, promo: { color: "slate" }, beli: { fill: "yellow", color: "white" } },
    [
      [["Perbaiki `Harga`. Abu muda di latar putih hanya sekitar 2.5:1.", "Fix the `Price`. Light gray on white is only about 2.5:1."], [{ contrast: "harga", min: 4.5 }], ["Coba warna yang lebih gelap.", "Try a darker color."], "color"],
      [["Perbaiki `Info stok`, supaya tetap terasa mendesak dan terbaca.", "Fix the `Stock info`, so it still feels urgent and can be read."], [{ contrast: "stok", min: 4.5 }], ["Merah tua masih terasa mendesak.", "A dark red still feels urgent."], "color"],
      [["Perbaiki `Teks promo`. Latarnya hitam, jadi butuh teks terang.", "Fix the `Promo text`. Its background is black, so it needs light text."], [{ contrast: "promo", min: 4.5 }], ["Yang dibandingkan adalah pita di belakangnya, bukan latar putih.", "It is compared with the banner behind it, not the white page."], "color"],
      [["Perbaiki `Tombol beli`. Kamu boleh mengubah isi, teks, atau keduanya.", "Fix the `Buy button`. You may change the fill, the text or both."], [{ contrast: "beli", min: 4.5 }], ["Teks hitam di kuning juga lolos.", "Black text on yellow passes too."], "color"],
    ],
  ),
  quiz("uiux-kontras-05", ["Memilih warna teks", "Choosing a text color"], ["Desainer ingin keterangan terasa lembut dan memilih abu dengan kontras 3:1 untuk teks 14px. Apa saranmu?", "A designer wants a soft caption and picks a gray with 3:1 contrast for 14px text. What do you suggest?"], ["Berapa angka minimal untuk teks biasa?", "What is the minimum for normal text?"], [
    [["Gelapkan abunya sampai minimal 4.5:1", "Darken the gray to at least 4.5:1"], ["Betul. Abu tua masih terasa lebih tenang daripada hitam.", "Right. Dark gray still feels calmer than black."]],
    [["Tidak apa-apa, 3:1 cukup untuk semua teks", "It is fine, 3:1 is enough for all text"], ["3:1 hanya untuk teks besar, sekitar 24px, atau 19px kalau tebal.", "3:1 is only for large text: about 24px, or 19px when bold."]],
    [["Kecilkan teksnya supaya terasa lebih lembut", "Make the text smaller so it feels softer"], ["Teks kecil justru butuh kontras lebih kuat.", "Small text needs more contrast, not less."]],
    [["Tambahkan bayangan pada teks", "Add a shadow to the text"], ["Bayangan membuat huruf kecil makin kabur.", "A shadow makes small letters blurrier."]],
  ]),

  // Components
  canvas(
    "uiux-komponen-04",
    {
      title: ["Samakan keluarga tombol", "Unify a family of buttons"],
      prompt: ["Tiga tombol ini dibuat di hari yang berbeda, dan terlihat begitu. Jadikan satu keluarga: ukuran dan sudut sama, warna sesuai peran.", "These three buttons were made on different days, and it shows. Make them one family: same size and corners, color by role."],
      hint: ["Tombol pertama sudah benar. Ikuti dia.", "The first button is already right. Follow it."],
      explain: ["Ukuran dan sudut milik komponennya, warna milik variannya. Kalau dipisah begini, tombol baru tinggal meniru.", "Size and corners belong to the component, color to the variant. Split that way, a new button is quick to make."],
    },
    { w: 320, h: 272, fill: "white" },
    [
      button("utama", ["Tombol utama", "Primary button"], beli, { x: 16, y: 16, w: 288 }),
      button("kedua", ["Tombol kedua", "Secondary button"], ["Simpan", "Save"], { x: 16, y: 80, w: 288, fill: "sky", color: "ink" }),
      button("bahaya", ["Tombol hapus", "Delete button"], ["Hapus", "Delete"], { x: 16, y: 144, w: 288, fill: "red" }),
      button("bagikan", ["Tombol bagikan", "Share button"], ["Bagikan", "Share"], { x: 16, y: 208, w: 288, fill: "sky", color: "ink" }),
    ],
    { utama: {}, kedua: { w: 200, h: 32, radius: 0, fill: "green", color: "white" }, bahaya: { w: 240, h: 56, radius: 24, fill: "blue" } },
    [
      [["Samakan ukuran `Tombol kedua` dan `Tombol hapus` dengan yang pertama: 288 × 48px.", "Give the `Secondary button` and `Delete button` the first one's size: 288 × 48px."], [{ layer: "kedua", only: ["w", "h"] }, { layer: "bahaya", only: ["w", "h"] }], ["Semua tombol harus sama tinggi.", "All buttons should be the same height."], "size"],
      [["Samakan sudutnya: 8px untuk keduanya.", "Match the corners: 8px for both."], [{ layer: "kedua", only: ["radius"] }, { layer: "bahaya", only: ["radius"] }], ["Sudut adalah ciri keluarga.", "Corners are a family trait."], "size"],
      [["Beri warna sesuai peran: `Simpan` biru muda dengan teks hitam, `Hapus` merah.", "Color by role: `Save` light blue with black text, `Delete` red."], [{ layer: "kedua", only: ["fill", "color"] }, { layer: "bahaya", only: ["fill"] }], ["Hanya satu tombol yang boleh terlihat paling penting.", "Only one button may look the most important."], "color"],
      [["Tambahkan tombol `Bagikan` di bawahnya, dengan gaya yang sama seperti `Simpan`.", "Add a `Share` button below, in the same style as `Save`."], [{ layer: "bagikan" }], ["Tidak ada yang perlu diputuskan ulang. Tiru saja `Simpan`.", "There is nothing new to decide. Copy `Save`."], "add"],
    ],
  ),
  quiz("uiux-komponen-05", ["Mengubah satu komponen", "Changing one component"], ["Tombol dipakai di 40 layar. Klien minta sudutnya lebih bulat. Apa keuntungan memakai komponen?", "A button is used on 40 screens. The client wants rounder corners. How does a component help?"], ["Berapa kali kamu harus mengubahnya?", "How many times do you need to change it?"], [
    [["Ubah sekali di komponen utama, semua layar ikut", "Change the main component once and every screen follows"], ["Betul. Salinannya mengikuti komponen utama.", "Right. The copies follow the main component."]],
    [["Tombolnya otomatis lebih bagus", "The button looks better by itself"], ["Komponen menjaga konsistensi, bukan selera.", "A component protects consistency, not taste."]],
    [["Klien tidak bisa minta perubahan lagi", "The client can no longer ask for changes"], ["Perubahan tetap ada, hanya lebih murah.", "Changes still come, they are just cheaper."]],
    [["Kamu hanya perlu mengubah 20 layar", "You only need to change 20 screens"], ["Tidak perlu mengubah layar satu per satu sama sekali.", "You do not need to edit screens one by one at all."]],
  ]),

  canvas(
    "uiux-form-04",
    {
      title: ["Lengkapi form nomor HP", "Complete a phone number form"],
      prompt: ["Form ini tidak punya label, kolomnya terlalu pendek, dan tidak menjelaskan kesalahan. Lengkapi seperti contoh.", "This form has no label, the field is too short and errors are not explained. Complete it like the example."],
      hint: ["Urutannya dari atas: label, kolom, pesan, tombol.", "From the top: label, field, message, button."],
      explain: ["Label tetap terlihat setelah orang mengetik, dan pesan salahnya memberi tahu cara memperbaiki.", "The label stays visible while people type, and the error says how to fix it."],
    },
    { w: 320, h: 224, fill: "white" },
    [
      text("label", ["Label", "Label"], ["Nomor HP", "Phone number"], { x: 16, y: 16, w: 200, bold: true }),
      box("kolom", ["Kolom isian", "Input field"], { x: 16, y: 48, w: 288, h: 56, fill: "mist", radius: 8 }),
      text("isi", ["Isi kolom", "Field value"], ["0812", "0812"], { x: 32, y: 64, w: 160 }),
      text("galat", ["Pesan salah", "Error message"], ["Nomor minimal 10 angka", "Use at least 10 digits"], { x: 16, y: 112, w: 288, size: 14, color: "red" }),
      button("kirim", ["Tombol kirim", "Send button"], ["Kirim kode", "Send code"], { x: 16, y: 152, w: 288 }),
    ],
    { kolom: { h: 32 }, isi: {}, kirim: { text: ["OK", "OK"] } },
    [
      [["Tambahkan label `Nomor HP` yang tebal di atas kolom.", "Add a bold `Phone number` label above the field."], [{ layer: "label", only: ["text", "x", "y", "bold"] }], ["Label ditaruh 16px dari kiri dan atas.", "Place the label 16px from the left and top."], "add"],
      [["Tinggikan `Kolom isian` menjadi 56px supaya mudah diketuk.", "Raise the `Input field` to 56px so it is easy to tap."], [{ layer: "kolom", only: ["h"] }], ["Kolom isian butuh ruang di atas dan bawah tulisannya.", "A field needs room above and below its text."], "size"],
      [["Tambahkan pesan `Nomor minimal 10 angka` di bawah kolom: 14px, merah.", "Add the message `Use at least 10 digits` below the field: 14px, red."], [{ layer: "galat", only: ["text", "x", "y", "size", "color"] }], ["Pesannya 8px di bawah kolom, jadi 112px dari atas.", "The message sits 8px below the field, so 112px from the top."], "add"],
      [["Ganti tulisan tombol `OK` menjadi `Kirim kode`.", "Change the button text from `OK` to `Send code`."], [{ layer: "kirim", only: ["text"] }], ["Tombol harus menyebut apa yang terjadi setelah ditekan.", "A button should say what happens when you press it."], "words"],
    ],
  ),
  quiz("uiux-form-05", ["Label atau contoh isian?", "Label or placeholder?"], ["Kenapa label tidak boleh diganti dengan contoh isian di dalam kolom?", "Why should a placeholder inside the field not replace the label?"], ["Apa yang terjadi saat orang mulai mengetik?", "What happens when people start typing?"], [
    [["Contoh isian hilang saat mengetik, jadi orang lupa kolom itu untuk apa", "The placeholder disappears while typing, so people forget what the field is for"], ["Betul. Label di luar kolom selalu terlihat.", "Right. A label outside the field is always visible."]],
    [["Contoh isian tidak bisa berwarna", "Placeholders cannot have a color"], ["Bisa diberi warna, tapi masalahnya bukan itu.", "They can, but that is not the problem."]],
    [["Label membuat form lebih panjang, dan itu lebih baik", "Labels make a form longer, and longer is better"], ["Panjang bukan tujuannya. Kejelasan yang dicari.", "Length is not the goal. Clarity is."]],
    [["Contoh isian hanya berfungsi di komputer", "Placeholders only work on computers"], ["Di HP juga muncul.", "They show on phones as well."]],
  ]),

  canvas(
    "uiux-navigasi-04",
    {
      title: ["Buat navigasi bawah", "Build a bottom navigation bar"],
      prompt: ["Menu bawah ini belum rata dan kurang satu tujuan. Buat empat tombol yang sama lebar, lalu tandai halaman yang sedang dibuka.", "This bottom bar is uneven and misses a destination. Make four equal buttons, then mark the page that is open."],
      hint: ["320px dibagi 4 tombol sama dengan 80px.", "320px divided by 4 buttons is 80px."],
      explain: ["Letak yang tetap dan tanda halaman aktif menjawab dua pertanyaan: aku di mana, dan bisa ke mana.", "Fixed places and an active mark answer two questions: where am I, and where can I go."],
    },
    { w: 320, h: 240, fill: "white" },
    [
      text("judul", title, ["Toko", "Shop"], { x: 16, y: 16, w: 200, size: 24, bold: true }),
      ...(
        [
          ["toko", ["Toko", "Shop"], "blue", "white"],
          ["cari", ["Cari", "Search"], "mist", "ink"],
          ["pesan", ["Pesan", "Orders"], "mist", "ink"],
          ["akun", ["Akun", "Me"], "mist", "ink"],
        ] as const
      ).map(([id, words, fill, color], i) => button(id, [`Menu ${words[0]}`, `${words[1]} tab`], words, { x: i * 80, y: 184, w: 80, h: 56, fill, color, radius: 0 })),
    ],
    { judul: {}, toko: { fill: "mist", color: "ink" }, cari: { w: 104 }, pesan: { x: 184, w: 64 } },
    [
      [["Samakan lebar `Menu Cari` dan `Menu Pesan` menjadi 80px, tanpa celah.", "Make the `Search tab` and `Orders tab` 80px wide, with no gaps."], [{ layer: "cari", only: ["x", "w"] }, { layer: "pesan", only: ["x", "w"] }], ["Menu Cari mulai di 80px, Menu Pesan di 160px.", "Search starts at 80px and Orders at 160px."], "size"],
      [["Tambahkan tujuan keempat, `Akun`, di pojok kanan bawah: 80 × 56px.", "Add the fourth destination, `Me`, in the bottom right corner: 80 × 56px."], [{ layer: "akun", only: ["text", "x", "y", "w", "h"] }], ["Jarak kirinya 240px, jarak atasnya 184px.", "It sits 240px from the left and 184px from the top."], "add"],
      [["Samakan gaya `Akun` dengan menu lain: isi abu sangat muda, teks hitam, sudut 0px.", "Match `Me` to the other tabs: very light gray fill, black text, 0px corners."], [{ layer: "akun", only: ["fill", "color", "radius"] }], ["Menu yang tidak aktif semuanya sama.", "All inactive tabs look the same."], "color"],
      [["Tandai `Menu Toko` sebagai halaman aktif: isi biru, teks putih.", "Mark the `Shop tab` as the open page: blue fill, white text."], [{ layer: "toko", only: ["fill", "color"] }], ["Judul halamannya `Toko`, jadi menu itulah yang aktif.", "The page title is `Shop`, so that tab is active."], "color"],
    ],
  ),
  quiz("uiux-navigasi-05", ["Memilih pola navigasi", "Choosing a navigation pattern"], ["Aplikasi HP punya empat tujuan utama yang dipakai setiap hari. Pola mana yang paling cocok?", "A phone app has four main destinations that people use every day. Which pattern fits best?"], ["Yang sering dipakai harus terlihat dan mudah dijangkau.", "Things people use often should be visible and easy to reach."], [
    [["Navigasi bawah dengan ikon dan label", "A bottom bar with icons and labels"], ["Betul. Keempatnya selalu terlihat dan dekat dengan ibu jari.", "Right. All four stay visible and close to the thumb."]],
    [["Menu tersembunyi di balik ikon tiga garis", "A menu hidden behind a three-line icon"], ["Tujuan harian jadi butuh dua ketukan dan mudah terlupa.", "Daily destinations then take two taps and are easy to forget."]],
    [["Breadcrumb di bagian atas", "Breadcrumbs at the top"], ["Breadcrumb menunjukkan kedalaman halaman, bukan tujuan utama.", "Breadcrumbs show how deep a page is, not the main destinations."]],
    [["Ikon saja tanpa tulisan", "Icons without any text"], ["Banyak ikon punya lebih dari satu arti.", "Many icons mean more than one thing."]],
  ]),

  canvas(
    "uiux-state-04",
    {
      title: ["Desain keranjang kosong", "Design an empty cart"],
      prompt: ["Keranjang kosong ini hanya berkata `Data tidak ada`. Jadikan layar yang menjelaskan keadaan dan memberi langkah berikutnya.", "This empty cart only says `No data`. Turn it into a screen that explains what is going on and offers a next step."],
      hint: ["Tiga hal: apa yang terjadi, kenapa, dan apa berikutnya.", "Three things: what happened, why, and what is next."],
      explain: ["Layar kosong adalah kesan pertama bagi pengguna baru. Satu tombol cukup untuk mengajak mereka mulai.", "An empty screen is a new user's first impression. One button is enough to get them going."],
    },
    { w: 320, h: 264, fill: "white" },
    [
      box("gambar", ["Tempat gambar", "Picture area"], { x: 16, y: 16, w: 80, h: 80, fill: "sky", radius: 16 }),
      text("judul", title, ["Keranjang masih kosong", "Your cart is empty"], { x: 16, y: 112, w: 288, size: 20, bold: true }),
      text("isi", ["Penjelasan", "Explanation"], ["Kue pilihanmu akan muncul di sini", "Cakes you pick will show up here"], { x: 16, y: 152, w: 288, color: "slate" }),
      button("aksi", ["Tombol lihat kue", "Browse button"], ["Lihat kue", "Browse cakes"], { x: 16, y: 200, w: 288 }),
    ],
    { gambar: {}, judul: { text: ["Data tidak ada", "No data"] } },
    [
      [["Ganti judulnya menjadi `Keranjang masih kosong`.", "Change the title to `Your cart is empty`."], [{ layer: "judul", only: ["text"] }], ["Pakai kata yang dipakai pembeli, bukan kata sistem.", "Use the shopper's words, not the system's."], "words"],
      [["Tambahkan penjelasan `Kue pilihanmu akan muncul di sini` di bawah judul.", "Add the explanation `Cakes you pick will show up here` below the title."], [{ layer: "isi", only: ["text", "x", "y"] }], ["Jaraknya 8px dari judul, jadi 152px dari atas.", "It sits 8px below the title, so 152px from the top."], "add"],
      [["Tenangkan penjelasan itu dengan abu tua, dan lebarkan sampai 288px.", "Quiet that explanation with dark gray, and widen it to 288px."], [{ layer: "isi", only: ["color", "w"] }], ["Supaya muat satu baris dan tidak menyaingi judul.", "So it fits on one line and does not compete with the title."], "color"],
      [["Tambahkan tombol `Lihat kue` selebar 288px sebagai langkah berikutnya.", "Add a 288px wide `Browse cakes` button as the next step."], [{ layer: "aksi", only: ["text", "x", "y", "w"] }], ["Letaknya 200px dari atas.", "It sits 200px from the top."], "add"],
    ],
  ),
  quiz("uiux-state-05", ["Setelah tombol ditekan", "After the button is pressed"], ["Pembeli menekan `Bayar`, lalu tidak ada yang berubah selama tiga detik. Risiko terbesarnya?", "A shopper presses `Pay` and nothing changes for three seconds. What is the biggest risk?"], ["Apa yang kamu lakukan kalau tombol seperti tidak bereaksi?", "What do you do when a button seems dead?"], [
    [["Orang menekan lagi dan bisa membayar dua kali", "People press again and may pay twice"], ["Betul. Tampilkan `Memproses...` dan matikan tombolnya sementara.", "Right. Show `Processing...` and disable the button for the moment."]],
    [["Tidak ada, tiga detik itu cepat", "None, three seconds is fast"], ["Tanpa tanda apa pun, satu detik sudah terasa lama.", "With no sign at all, even one second feels long."]],
    [["Warnanya terlihat pudar", "The color looks faded"], ["Warnanya tidak berubah. Justru itu masalahnya.", "The color does not change. That is the problem."]],
    [["HP pembeli menjadi lambat", "The shopper's phone slows down"], ["Yang bermasalah adalah kabar di layar, bukan HP-nya.", "The issue is what the screen tells people, not the phone."]],
  ]),

  canvas(
    "uiux-microcopy-04",
    {
      title: ["Tulis ulang kotak konfirmasi", "Rewrite a confirmation box"],
      prompt: ["`Anda yakin? Ya / Tidak` memaksa orang menebak. Tulis ulang supaya setiap tombol bisa dipahami tanpa membaca judulnya.", "`Are you sure? Yes / No` makes people guess. Rewrite it so each button makes sense without the title."],
      hint: ["Bayangkan orang hanya membaca tulisan di tombol.", "Imagine people read only the buttons."],
      explain: ["Tombol yang menyebut tindakannya mencegah salah tekan, terutama untuk hal yang tidak bisa dibatalkan.", "Buttons that name their action prevent mistakes, above all when there is no undo."],
    },
    { w: 320, h: 256, fill: "white" },
    [
      text("judul", title, ["Hapus alamat rumah?", "Delete home address?"], { x: 16, y: 16, w: 288, size: 20, bold: true }),
      text("isi", ["Penjelasan", "Explanation"], ["Kamu harus mengetiknya lagi untuk memakainya.", "You will need to type it again to use it."], { x: 16, y: 56, w: 288, h: 48, color: "slate" }),
      button("hapus", ["Tombol hapus", "Delete button"], ["Hapus alamat", "Delete address"], { x: 16, y: 120, w: 288, fill: "red" }),
      button("simpan", ["Tombol simpan", "Keep button"], ["Tetap simpan", "Keep it"], { x: 16, y: 184, w: 288, fill: "mist", color: "ink" }),
    ],
    {
      judul: { text: ["Anda yakin?", "Are you sure?"] },
      isi: { text: ["Operasi ini akan mengeksekusi penghapusan data.", "This operation will execute a data deletion."] },
      hapus: { text: ["Ya", "Yes"], fill: "blue" },
      simpan: { text: ["Tidak", "No"] },
    },
    [
      [["Ganti judulnya menjadi `Hapus alamat rumah?`", "Change the title to `Delete home address?`"], [{ layer: "judul", only: ["text"] }], ["Sebutkan apa yang akan dihapus.", "Name the thing that will be deleted."], "words"],
      [["Ganti penjelasannya menjadi `Kamu harus mengetiknya lagi untuk memakainya.`", "Change the explanation to `You will need to type it again to use it.`"], [{ layer: "isi", only: ["text"] }], ["Jelaskan akibatnya bagi orang itu, bukan bagi sistem.", "Explain what it means for the person, not the system."], "words"],
      [["Ganti `Ya` menjadi `Hapus alamat`, dan beri warna merah.", "Change `Yes` to `Delete address` and make it red."], [{ layer: "hapus", only: ["text", "fill"] }], ["Merah menandai tindakan yang tidak bisa dibatalkan.", "Red marks an action without an undo."], "words"],
      [["Ganti `Tidak` menjadi `Tetap simpan`.", "Change `No` to `Keep it`."], [{ layer: "simpan", only: ["text"] }], ["Sebutkan apa yang terjadi kalau tidak jadi menghapus.", "Say what happens if they do not delete it."], "words"],
    ],
  ),
  quiz("uiux-microcopy-05", ["Pesan kesalahan yang membantu", "An error message that helps"], ["Kata sandi ditolak karena terlalu pendek. Pesan mana yang paling membantu?", "A password is rejected because it is too short. Which message helps most?"], ["Cari yang memberi tahu cara memperbaikinya.", "Look for the one that says how to fix it."], [
    [["\"Pakai minimal 8 karakter.\"", "\"Use at least 8 characters.\""], ["Betul. Pendek, dan orang langsung tahu harus berbuat apa.", "Right. It is short, and people know what to do."]],
    [["\"Input tidak valid.\"", "\"Invalid input.\""], ["Orang tahu ada yang salah, tapi tidak tahu apa.", "People learn that something is wrong, but not what."]],
    [["\"Kamu salah mengisi kata sandi!\"", "\"You entered the password wrong!\""], ["Ini menyalahkan orangnya, dan tetap tidak memberi solusi.", "It blames the person and still offers no fix."]],
    [["\"Error 422: validasi gagal.\"", "\"Error 422: validation failed.\""], ["Kode ini berguna untuk programmer, bukan untuk pengguna.", "That code helps programmers, not users."]],
  ]),
];
