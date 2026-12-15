<div align="center">
  <img src="src/app/icon.svg" width="64" height="64" alt="">
  <h1>Coding Class</h1>
  <p>Belajar coding lewat peta petualangan, contoh interaktif, dan latihan langsung di browser.</p>
  <p><strong>24 kursus</strong> · <strong>469 pelajaran</strong> · <strong>Bahasa Indonesia &amp; Inggris</strong></p>
  <p>
    <a href="#mulai-lokal">Mulai lokal</a> ·
    <a href="#isi-kursus">Isi kursus</a> ·
    <a href="#pengujian">Pengujian</a> ·
    <a href="#struktur-proyek">Struktur proyek</a>
  </p>
</div>

[![Pelajaran JavaScript yang memperlihatkan bagaimana perubahan nama memengaruhi hasil di konsol](docs/course-qa/screens/javascript-desktop.jpg)](docs/course-qa/screens/javascript-desktop.jpg)

Di pelajaran pertama JavaScript, kamu bisa menebak hasil ketika nama `Bit` diganti menjadi `Rio`, menjalankan kode, lalu membandingkan kedua hasilnya. Kamu mendapat XP saat pertama kali menyelesaikan latihan. Peta kursus menandai level yang sudah kamu selesaikan.

[Lihat tampilan ponsel](docs/course-qa/screens/javascript-mobile.jpg) · [Lihat contoh HTML](docs/course-qa/screens/html-desktop.jpg) · [Lihat contoh Python](docs/course-qa/screens/python-desktop.jpg)

## Mulai lokal

Gunakan Node.js 24 LTS dan pnpm 11.6.0. Versi pnpm ditetapkan di [package.json](package.json).

```sh
git clone https://github.com/drepradhit/coding-class.git
cd coding-class
pnpm install --frozen-lockfile
pnpm content:build
pnpm dev
```

Buka [localhost:3000](http://localhost:3000). Untuk mencoba satu pelajaran, buka [Apa Itu HTML?](http://localhost:3000/belajar/html/pengenalan/apa-itu-html) lalu pilih **Coba Sendiri**.

Mode tamu berjalan tanpa file `.env` atau database. Progres belajar tamu hanya berlaku selama sesi halaman. Editor [Playground](http://localhost:3000/playground) menyimpan draf di browser dan menyediakan tautan untuk membagikan kode.

<details>
<summary><strong>Aktifkan akun dan sinkronisasi progres</strong></summary>

1. Salin [`.env.example`](.env.example) ke `.env.local`.
2. Isi `DATABASE_URL` dengan koneksi PostgreSQL yang mendukung SSL. Atur `BETTER_AUTH_URL` sesuai alamat aplikasi dan gunakan hasil `openssl rand -base64 32` untuk `BETTER_AUTH_SECRET`.
3. Siapkan tabel Better Auth menggunakan [konfigurasi autentikasi](src/lib/auth/auth.ts). Setelah tabel `user` tersedia, jalankan [migrasi progres](db/0001_user_progress.sql).
4. Untuk pendaftaran lewat email, isi `BREVO_API_KEY` dan `BREVO_SENDER_EMAIL` dengan alamat pengirim terverifikasi. Aplikasi membuat tabel `signup_challenge` saat pertama kali dibutuhkan.
5. Untuk login Google atau GitHub, isi pasangan ID dan secret penyedia di file yang sama. Daftarkan URL callback `/api/auth/callback/google` atau `/api/auth/callback/github` pada domain aplikasi.
6. Jalankan ulang server dan buka [halaman masuk](http://localhost:3000/masuk).

</details>

## Isi kursus

| Bidang | Kursus |
| --- | --- |
| Dasar | Mulai Ngoding, Git & GitHub, Struktur Data & Algoritma |
| Web | HTML, CSS, JavaScript, TypeScript, React, Node.js, PHP, Laravel |
| Bahasa pemrograman | Python, C, C++, Java, C#, Go, Rust, Kotlin, Swift, Dart |
| Data dan desain | SQL & Database, Desain UI/UX |
| Keamanan | Keamanan aplikasi web dengan simulasi dan evaluasi per modul |

Sebanyak 415 pelajaran tersedia dalam bahasa Indonesia dan Inggris. Kursus keamanan memiliki 54 pelajaran berbahasa Indonesia. Terjemahan dihitung sebagai satu pelajaran yang sama.

Pilih [jalur belajar](http://localhost:3000/roadmap) untuk mengikuti urutan kursus berdasarkan tujuanmu, atau buka [katalog](http://localhost:3000/belajar) untuk memilih sendiri.

## Pengujian

Pasang Chromium sekali dengan `pnpm exec playwright install chromium` untuk pemeriksaan konten dan pengujian browser.

| Perintah | Kegunaan |
| --- | --- |
| `pnpm lint` | Memeriksa kode dengan ESLint |
| `pnpm typecheck` | Membuat tipe rute dan memeriksa TypeScript |
| `pnpm test` | Menjalankan tes unit dengan Vitest |
| `pnpm content:check` | Memeriksa materi, referensi latihan, dan hasil contoh kode |
| `pnpm test:e2e` | Menguji alur pengguna di desktop dan ponsel dengan Playwright |
| `pnpm build` | Mengompilasi MDX, membuat indeks Pagefind, dan membangun aplikasi Next.js |
| `pnpm start` | Menjalankan hasil build produksi |

Jalankan `typecheck`, `content:check`, dan `build` bergantian karena ketiganya menulis ke `.velite/`. Untuk menguji server yang sudah berjalan, gunakan `PLAYWRIGHT_BASE_URL=http://localhost:3000 pnpm test:e2e`.

## Struktur proyek

| Folder | Isi |
| --- | --- |
| [src/app](src/app) | Halaman dan endpoint Next.js App Router |
| [src/components](src/components) | Komponen React untuk peta, pelajaran, editor, dan latihan |
| [src/lib](src/lib) | Penilaian, eksekusi kode, bahasa, akun, dan progres |
| [content](content) | Katalog, pelajaran MDX, contoh interaktif, dan soal |
| [course](course) dan [guided](guided) | Manifes dan materi acuan untuk validasi kursus keamanan |
| [scripts](scripts) | Pembuatan indeks pencarian dan pemeriksaan konten |
| [tests](tests) | Tes unit dan alur pengguna |
