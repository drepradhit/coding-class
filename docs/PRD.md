# PRD — Coding Class

> Product Requirements Document  
> Versi: 1.0 · Status: Draft · Bahasa produk: Indonesia (English menyusul)

---

## 1. Ringkasan

**Coding Class** adalah platform belajar pemrograman **gratis**, berbahasa Indonesia, dengan konsep seperti W3Schools: baca materi singkat, **langsung coba kodenya di browser**, lalu kerjakan latihan. Materinya mencakup dasar web (HTML, CSS, JavaScript), struktur data & algoritma, sampai teknologi frontend dan backend yang paling banyak dipelajari (React, Next.js, Node.js, Laravel, Python, Rust, Go, dan lainnya).

Pembedanya dari W3Schools:

1. **Bahasa Indonesia** yang santai, jelas, dan nggak kaku.
2. **Desain modern ala Gen Z**: soft pastel, kartu membulat, tombol pill hitam, animasi halus (lihat `DESIGN.md`).
3. **Gamification ringan**: XP, level, streak, badge, sertifikat.
4. **Visualisasi struktur data & algoritma** yang beranimasi, bisa dijalankan langkah demi langkah.
5. **100% gratis, tanpa AI, tanpa API berbayar.** Semua kode dijalankan di browser pengguna.

---

## 2. Masalah

- Materi coding lengkap dan terstruktur kebanyakan berbahasa Inggris. Pemula di Indonesia sering mentok di bahasanya, bukan di konsepnya.
- Tutorial berbahasa Indonesia tersebar di YouTube atau blog: tidak berurutan, tidak ada latihan, dan tidak ada tempat untuk langsung mencoba kode.
- Platform interaktif yang bagus (Codecademy, Scrimba) sebagian besar berbayar.
- Tampilan web belajar yang lama terasa membosankan untuk generasi muda.

## 3. Visi

> "Tempat pertama yang dibuka anak Indonesia waktu mau belajar ngoding, dan tempat yang terus dibuka sampai mereka jadi developer."

## 4. Target Pengguna

| Persona | Deskripsi | Kebutuhan utama |
|---|---|---|
| **Pemula total** | Pelajar atau mahasiswa yang belum pernah ngoding | Mulai dari nol, urutan jelas, langsung bisa coba |
| **Mahasiswa IT** | Butuh pemahaman struktur data dan bahan tugas | Penjelasan konsep, visualisasi, latihan soal |
| **Career switcher** | Pekerja yang mau pindah ke dunia tech | Roadmap karier, proyek untuk portofolio |
| **Developer junior** | Sudah bisa dasar, mau belajar framework baru | Referensi cepat, materi React/Laravel/Rust |
| **Pencari referensi** | Siapa pun yang lupa sintaks | Halaman referensi dan cheatsheet yang cepat dicari |

## 5. Goals & Non-Goals

### Goals
- G1: Semua materi bisa dibaca **tanpa login**.
- G2: Setiap materi punya contoh yang bisa **dicoba langsung** (selama bahasanya bisa jalan di browser).
- G3: Setiap bab punya **latihan** dengan pengecekan otomatis.
- G4: Biaya operasional **Rp0** di fase awal (memakai free tier saja).
- G5: Cepat dan ringan: Lighthouse ≥ 90 untuk Performance, Accessibility, Best Practices, dan SEO.
- G6: Enak dipakai di HP.

### Non-Goals (TIDAK dikerjakan)
- ❌ Fitur AI apa pun (AI tutor, AI hint, dan sejenisnya).
- ❌ API atau layanan berbayar.
- ❌ Server untuk menjalankan kode (code runner backend). Semua eksekusi kode terjadi di browser.
- ❌ Fitur premium atau pembayaran (belum).
- ❌ Aplikasi mobile native. Cukup PWA.
- ❌ Forum internal. Diskusi diarahkan ke Discord atau GitHub Discussions.
- ❌ Video course.

---

## 6. Fitur

Prioritas: **P0** = wajib ada di MVP · **P1** = Fase 2 · **P2** = Fase 3

### 6.1 Konten & Belajar
| ID | Fitur | Prioritas |
|---|---|---|
| F-01 | **Halaman materi (lesson)** dalam MDX: judul, isi, contoh kode, ringkasan, tombol sebelumnya/berikutnya | P0 |
| F-02 | **Sidebar daftar materi** per track, bisa dilipat per modul | P0 |
| F-03 | **"Coba Sendiri" (TryIt)**: editor kode dan preview langsung untuk HTML/CSS/JS | P0 |
| F-04 | **Playground** penuh (halaman terpisah, editor dan preview, bisa disimpan lokal dan dibagikan lewat URL) | P0 |
| F-05 | **Referensi**: daftar tag HTML, properti CSS, method JS (seperti W3Schools Reference) | P0 |
| F-06 | **Search global** (Ctrl/⌘ + K) untuk materi, referensi, dan latihan | P0 |
| F-07 | **Cheatsheet** per track yang bisa diunduh (PDF dari halaman print-friendly) | P1 |
| F-08 | **Runner Python** (Pyodide) dan **SQL** (sql.js) di browser | P1 |
| F-09 | **Runner React** (Sandpack) untuk materi React | P1 |
| F-10 | **Visualizer struktur data & algoritma** (sorting, stack, queue, linked list, tree, graph) dengan kontrol play/pause/step/speed | P1 |
| F-11 | Runner PHP (php-wasm) untuk materi PHP dasar | P2 |
| F-12 | Materi Rust/Go/Java/Laravel: kode dan **output yang sudah ditulis** (tidak dijalankan), plus instruksi menjalankan di komputer sendiri | P2 |
| F-13 | Versi bahasa Inggris (i18n) | P2 |

### 6.2 Latihan
| ID | Fitur | Prioritas |
|---|---|---|
| F-20 | **Kuis pilihan ganda** di akhir materi | P0 |
| F-21 | **Isi bagian kosong** pada kode (gaya W3Schools Exercise) | P0 |
| F-22 | **Coding challenge** dengan test case otomatis (JS di Web Worker, HTML/CSS lewat pengecekan DOM) | P0 |
| F-23 | Feedback instan: benar (animasi dan confetti), salah (petunjuk statis yang ditulis manual) | P0 |
| F-24 | **Mini project** per modul (checklist dan contoh solusi) | P1 |
| F-25 | **Daily challenge** (soal harian dari bank soal, dirotasi berdasarkan tanggal) | P2 |
| F-26 | Bank soal **persiapan interview** (DSA) | P2 |

### 6.3 Progres & Gamification
| ID | Fitur | Prioritas |
|---|---|---|
| F-30 | **Progress lokal** (localStorage) tanpa login | P0 |
| F-31 | "Lanjutkan dari terakhir" di dashboard | P0 |
| F-32 | **Login** (GitHub dan Google lewat Supabase Auth) dan sinkronisasi progres | P1 |
| F-33 | **XP & Level** (materi selesai +10, latihan benar +20, proyek +50) | P1 |
| F-34 | **Streak harian** | P1 |
| F-35 | **Badge** (contoh: "Hello World", "7 Hari Streak", "Lulus HTML") | P1 |
| F-36 | **Sertifikat** per track (lulus ujian akhir ≥ 80%) dengan ID verifikasi publik | P2 |
| F-37 | **Profil publik** (`/u/username`): skill, badge, sertifikat | P2 |
| F-38 | Leaderboard mingguan (opsional, bisa dimatikan di pengaturan) | P2 |

### 6.4 Navigasi & Pengalaman
| ID | Fitur | Prioritas |
|---|---|---|
| F-40 | **Landing page** dengan animasi | P0 |
| F-41 | **Dashboard** 3 kolom sesuai referensi desain | P0 |
| F-42 | **Halaman Jalur Belajar (track list)** dan **detail track** | P0 |
| F-43 | **Roadmap karier** (Frontend, Backend Laravel, Fullstack JS, dan lainnya) berupa jalur node yang bisa diklik | P1 |
| F-44 | Bookmark dan catatan per materi | P1 |
| F-45 | Dark mode | P1 |
| F-46 | PWA (bisa di-install, materi yang pernah dibuka bisa dibaca offline) | P1 |
| F-47 | Responsive penuh (HP, tablet, desktop) | P0 |
| F-48 | Shortcut keyboard (Ctrl+K untuk search, Ctrl+Enter untuk menjalankan kode, ← → untuk pindah materi) | P0 |

---

## 7. User Stories (MVP)

- Sebagai **pemula**, aku mau membuka materi HTML tanpa daftar akun, supaya bisa langsung belajar.
- Sebagai **pemula**, aku mau menekan "Coba Sendiri" dan mengubah kodenya, supaya paham efek tiap baris.
- Sebagai **pelajar**, aku mau mengerjakan latihan dan langsung tahu benar atau salah, supaya tahu aku sudah paham atau belum.
- Sebagai **pelajar**, aku mau dashboard menampilkan materi terakhir yang kubuka, supaya bisa lanjut dengan satu klik.
- Sebagai **developer**, aku mau menekan Ctrl+K dan mengetik "flexbox", supaya langsung ke materi atau referensinya.
- Sebagai **pengguna HP**, aku mau membaca materi dan mencoba kode dengan nyaman di layar kecil.

## 8. Alur Utama

1. **Pengunjung baru**: Landing → "Mulai Belajar Gratis" → pilih track (misalnya HTML) → materi pertama → TryIt → latihan → materi berikutnya.
2. **Pengunjung kembali**: buka situs → dashboard → kartu "Lanjutkan Belajar" → materi terakhir.
3. **Cari referensi**: Ctrl+K → ketik kata kunci → halaman referensi → TryIt.
4. **(Fase 2) Login**: klik avatar → login dengan GitHub/Google → progres lokal digabung ke akun.

---

## 9. Metrik Keberhasilan

| Metrik | Target 3 bulan setelah rilis |
|---|---|
| Pengunjung unik per bulan | 10.000 |
| % pengunjung yang menjalankan TryIt minimal sekali | ≥ 40% |
| % pengunjung yang menyelesaikan 1 latihan | ≥ 20% |
| Retensi 7 hari | ≥ 15% |
| Lighthouse (semua kategori) | ≥ 90 |
| Biaya infrastruktur | Rp0 |

Analytics memakai layanan gratis yang ramah privasi (misalnya Vercel Analytics free tier atau Umami self-host di free tier). Tidak ada tracking pihak ketiga yang invasif.

---

## 10. Batasan & Asumsi

- **Hosting**: Vercel Hobby (gratis). Catatan: paket Hobby ditujukan untuk penggunaan non-komersial. Kalau nanti dimonetisasi, pindah ke paket berbayar atau ke Cloudflare Pages.
- **Database dan Auth** (Fase 2): Supabase free tier. Batasnya perlu dipantau. Project free tier bisa di-pause kalau tidak aktif.
- **Eksekusi kode** sepenuhnya di browser (iframe sandbox, Web Worker, WebAssembly). Bahasa yang tidak bisa jalan di browser ditampilkan dengan output statis.
- **Konten** ditulis sebagai file MDX di repo. Tidak memakai CMS berbayar.

## 11. Risiko

| Risiko | Mitigasi |
|---|---|
| Volume konten sangat besar, proyek tidak pernah rilis | Rilis bertahap per track. MVP cukup HTML, CSS, dan JS yang lengkap. |
| Kode pengguna membuat tab hang (infinite loop) | Jalankan di Web Worker dengan timeout, atau iframe sandbox dengan tombol reset |
| Bundle Pyodide dan wasm besar | Lazy-load hanya di halaman yang membutuhkan, tampilkan indikator loading |
| Free tier Supabase habis atau project di-pause | Progres tetap tersimpan lokal. Sinkronisasi bersifat tambahan, bukan syarat. |
| Konten salah atau ketinggalan versi | Setiap materi punya frontmatter `updatedAt` dan `version`, plus tombol "Laporkan kesalahan" (link ke GitHub Issues) |

---

## 12. Rencana Rilis

### Fase 1: MVP
- Landing page, dashboard (layout 3 kolom), halaman track, halaman materi
- Track lengkap: **Mulai Ngoding, HTML, CSS, JavaScript**
- TryIt dan Playground (HTML/CSS/JS)
- Latihan: kuis, isi bagian kosong, coding challenge (JS dan DOM)
- Referensi HTML, CSS, dan JS
- Search Ctrl+K, progress lokal, responsive, SEO dasar
- **Definition of Done**: seluruh halaman lolos Lighthouse ≥ 90, tidak ada error di console, semua latihan tervalidasi oleh test

### Fase 2: Engagement
- Supabase Auth dan sinkronisasi progres, XP, level, streak, badge
- Track: **Git & GitHub, TypeScript, Struktur Data & Algoritma (+ visualizer), Python, SQL, React, Tailwind**
- Dark mode, PWA, bookmark dan catatan, cheatsheet, roadmap karier

### Fase 3: Ekspansi
- Track: **Next.js, Vue, Node.js & Express, PHP, Laravel, Go, Rust, Java, Docker & DevOps, Keamanan Web, Persiapan Interview**
- Sertifikat, profil publik, leaderboard, daily challenge, versi bahasa Inggris

Detail isi setiap track ada di `CURRICULUM.md`.
