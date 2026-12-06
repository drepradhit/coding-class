# DESIGN v4: Coding Class ("Pixel RPG")

> Referensi visual utama: `docs/design-reference.png` (beranda v4). Versi lama diarsipkan dan tidak dipakai lagi: v1 pastel (`DESIGN-v1.md`), v2 dashboard e-learning teal (`DESIGN-v2.md`), v3 IDE gelap (`DESIGN-v3.md`).

## 1. Arah

- **Produk**: platform belajar coding gratis berbahasa Indonesia. Baca materi singkat, langsung coba kode, kerjakan latihan.
- **Karakter**: game RPG 8-bit yang terang dan ramah. Belajar terasa seperti naik level.
- **Dunia**: langit biru, awan pixel, tanah berumput, jendela menu RPG, HUD.
- **Kosakata game** (selalu disertai kata biasa supaya pemula tidak bingung): jalur = **dunia**, materi = **level**, modul = **area**, latihan = **quest**, XP = koin, streak = hati.
- **Momen**: (1) karakter milik pengguna menyapa namanya di beranda, (2) karakter berjalan di peta course sampai ke level berikutnya, (3) karakter bereaksi saat jawaban benar/salah dan saat level selesai.
- **Signature**: kotak pixel bersudut terbuka (`pixel`, `pixel-btn`) dan `Panel` sebagai jendela menu dengan title bar berwarna.

## 2. Aturan keras

1. **Light mode saja.**
2. **Angka harus asli.** Hati = streak, koin = XP, level dari `levelFromXp`. Tidak ada statistik karangan.
3. **Pixel art dibuat sendiri.** Ikon (hati, koin, awan, bintang, not) di `src/lib/pixel.ts`. Karakter 16×20 disusun dari layer di `src/lib/avatar-parts.ts` (kepala, wajah per ekspresi, rambut, topi, baju, lengan per pose, kaki per langkah) dan dirakit oleh `src/lib/avatar.ts`. Render lewat `Sprite` (satu frame), `Buddy` (animasi), atau `PixelIcon` (SVG, `shape-rendering: crispEdges`). Jangan menyalin karakter, aset, atau tampilan game yang sudah ada.
4. **Tidak ada sudut membulat.** Semua radius 0. Sudut terbuka dari outline pixel menggantikannya.
5. **Teks bacaan tidak memakai font pixel.** Font pixel hanya untuk judul, tombol, label, HUD, dan angka.
6. Dekorasi (awan, tanah, kursor `▶`, sprite) selalu `aria-hidden`. Informasinya ada di teks di sebelahnya.

## 3. Token (`src/styles/globals.css`)

| Token | Nilai | Pemakaian |
|---|---|---|
| `--page` | `#CFE8FF` | Langit: sidebar, hero landing |
| `--surface` | `#FFFBF0` | Area konten, jendela, kartu |
| `--surface-muted` / `--surface-sunken` | `#F6EFDC` / `#EBE2C8` | Hover, input, track bar, hati kosong |
| `--border` | `#DCD2B4` | Garis pemisah tipis di dalam daftar |
| `--ink` | `#1F2040` | Outline pixel, teks utama, latar blok kode |
| `--dirt` | `#B07A45` | Tanah di bawah rumput (dekorasi) |
| `--text-secondary` / `--text-muted` | `#45475F` / `#5F6178` | Muted lolos ≥4.7:1 di semua permukaan |
| `--teal-*` | rumput, `-400` `#5FBF4F` | Tombol utama, node "kamu di sini", bar XP |
| `--sun-*` | koin, `-400` `#FFC93C` | Tombol aksen, node selesai (bintang) |
| `--coral-*` | hati, `-400/-500` | Log aktivitas, badge |
| `--sky-*` | `-500` `#3D8BFD` | Label level, title bar status, fokus |

Skala nada: `-50` tint terang untuk latar, `-400/-500` isian terang dengan teks `ink`, `-700/-800` untuk teks berwarna.

- **Outline pixel**: `--pixel-outline` = empat bayangan keras 3px (`--px`), sudutnya terbuka. Utility `pixel` (kotak) dan `pixel-btn` (tombol dengan bayangan dalam yang turun 2px saat ditekan). Elemen ini butuh ruang ±3px di sekelilingnya; gap biasa sudah cukup.
- **Fokus**: `outline` 3px `--sky-500` offset 5px, karena `box-shadow` sudah dipakai untuk outline pixel.
- **Font**: **Jersey 10** (`font-pixel`) untuk judul, tombol, HUD, label. Satu ketebalan: `font-synthesis: none`, `font-size-adjust: 0.6`. Dipilih karena huruf "C" di Pixelify Sans terbaca seperti "O". Teks bacaan memakai Plus Jakarta Sans, kode memakai JetBrains Mono.
- **Kode**: blok kode tetap gelap (`--code-bg` = `--ink`), seperti layar konsol di dalam game.

## 4. Layout

- **App shell**: sidebar langit 256px (rail 80px di < 1024px dan di halaman materi/playground) berisi logo, menu RPG dengan kursor `▶`, kartu Quest harian, dan tanah di bawah. Top bar 64px berisi HUD (hati, koin, LV + bar), cari, dan avatar. Di bawah 768px: bottom tab bar.
- **Beranda**: satu adegan langit. Karakter berdiri di tanah dan menyapa ("Halo, {nama}!"), di sebelahnya kartu "Terakhir kamu belajar": course, `Level W-N · Area A`, judul materi, bar progres course, tombol **Lanjutkan** dan "Pilih course lain". Pemain baru mendapat tombol "Pilih course". Di bawahnya Status karakter dan Log petualangan. **Beranda tidak menampilkan peta level**; peta hanya ada di halaman course.
- **Pilih course** (`/belajar`): semua course bisa langsung dipilih, tidak harus urut.
- **Halaman course**: header bertint nada course (karakter siap/menang sesuai progres, tombol Mulai belajar), lalu peta petualangan: jalur ular 4 kolom, node level (bintang = selesai, `▶` = posisimu), label Area di awal tiap modul, kastil Finish.
- **Halaman materi**: bar atas sticky (← Peta, `Level W-N`, checkpoint per heading, "Latihan" = Boss), bar bawah sticky (karakter, `Checkpoint a/b`, Selesaikan level / Level berikutnya).
- **Karakter** (`/karakter`): panggung pratinjau + tombol "Coba gerakan", nama, Acak, Kembali ke Bit; panel Tipe, Warna kulit, Rambut, Topi, Baju, Celana, Sepatu. Setiap pilihan menampilkan karaktermu sendiri yang memakainya.
- **Landing**: hero langit (awan, koin, Bit berkata `console.log("Halo!")`, tanah), kartu "Pilih duniamu", arena editor asli, contoh quest asli, CTA rumput, footer.

## 5. Interaksi

- Tombol: tekan = turun 2px dan bayangan dalam berbalik (100ms). Kartu yang bisa diklik: naik 4px saat hover.
- Kursor `▶` berkedip (step) di menu aktif dan node level berikutnya.
- **Gerakan karakter** (`Buddy`, frame pixel bergantian, bukan tween halus):

| Momen | Aksi |
|---|---|
| Diam | berkedip tiap ~3 detik |
| Hover | melambai |
| Masuk beranda | melambai + "Halo!" |
| Mulai level / course | menunjuk ke depan + "Ayo!", lompat kecil |
| Jawaban benar | lompat, tangan ke atas, koin keluar (+ confetti, toast XP) |
| Jawaban salah | wajah sedih, keringat, goyang |
| Level / course selesai | menari menang dengan bintang |
| Di peta | berjalan dari posisi terakhir ke level sekarang sambil membawa laptop dan bersiul (maks 4 node per perjalanan) |

- Semua gerakan mati saat `prefers-reduced-motion`: karakter tetap tampil di pose yang sesuai, tanpa animasi.
- Angka XP dan level ber-tween saat berubah.
