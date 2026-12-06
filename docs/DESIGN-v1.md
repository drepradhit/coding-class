# DESIGN — Coding Class

> Design system & UI spec. **Referensi visual utama: `docs/design-reference.png`.**
> Wajib dibuka dan dipelajari sebelum mengerjakan UI apa pun.

---

## 1. Gaya Visual (inti)

Gaya yang dipakai: **"Soft Pastel Dashboard"**. Ciri-ciri persis dari referensi:

1. **App shell putih yang mengambang.** Seluruh aplikasi berada di dalam satu container putih besar dengan sudut sangat membulat (32px), di atas background lembut abu-lavender, dengan bayangan halus dan lebar.
2. **Layout 3 kolom.** Sidebar navigasi di kiri, konten utama (feed kartu) di tengah, widget di kanan.
3. **Kartu berwarna pastel.** Setiap kartu di kolom tengah punya background pastel yang berbeda-beda (biru muda, krem, pink, ungu muda, mint), tanpa border, radius 24px.
4. **Aksen hitam pekat.** Item navigasi aktif, tombol utama ("Send", "Follow"), dan badge angka memakai hitam solid berbentuk **pill**. Kontras hitam vs pastel ini kunci identitasnya.
5. **Elemen mengambang yang keluar dari shell.** Avatar bulat dengan ring putih tebal dan bayangan, sebagian keluar dari tepi container. Begitu juga composer bar di bawah yang menonjol keluar dari shell.
6. **Bentuk playful.** Kategori ditampilkan dalam bentuk berbeda-beda: lingkaran bergerigi (scalloped), lingkaran, rounded square, dan lingkaran berisi gambar.
7. **Tipografi tebal dan bersih.** Judul section tebal dan hitam (Feeds, Stories, Suggestions), teks meta abu-abu kecil.
8. **Ikon solid (filled)** kecil untuk navigasi.
9. **Ruang lega.** Padding besar, jarak antar elemen konsisten, tidak ada garis pemisah.

> Prinsip: **ceria tapi rapi**. Warna pastel memberi kesan fun dan Gen Z, hitam memberi kesan tegas dan modern. Jangan menambah gradient mencolok, border tebal, atau efek glassmorphism.

---

## 2. Pemetaan Referensi ke Coding Class

| Elemen di referensi | Versi Coding Class |
|---|---|
| Logo splash 3D + avatar user | Logo Coding Class + avatar user (atau avatar default) |
| Nama + @username | Nama + level ("Level 4 · 1.240 XP") + XP bar tipis |
| Nav: News Feed, Messages, Forums, Friends, Media, Settings | Nav: **Beranda, Jalur Belajar, Latihan, Playground, Referensi, Sertifikat, Pengaturan** |
| Badge angka hitam (6, 3) | Jumlah latihan yang belum selesai, materi baru |
| Kartu "Download the App" (border putus-putus) | Kartu **"Install Coding Class"** (PWA) atau **"Tantangan Harian"** |
| Judul "Feeds" + tab Recents/Friends/Popular | **"Lanjutkan Belajar"** + tab **Untukmu / Populer / Terbaru** |
| Kartu post pastel (avatar, nama, waktu, teks, foto, stats) | **Kartu materi**: ikon track, nama modul, "terakhir dibuka 2 jam lalu", deskripsi singkat, preview potongan kode, stats (durasi, jumlah latihan, progress %) |
| Pill reaksi pink "Wooow!!!" | Pill aksi pink **"Lanjut +20 XP"** |
| Tombol kebab bulat (⋮) | Menu kartu: bookmark, bagikan, reset progres |
| Composer "Share something" + File/Image/Location/Public + Send | **Quick Playground bar**: input "Tulis kode atau cari materi…" + chip bahasa (HTML, CSS, JS, Python) + tombol hitam **"Jalankan"** |
| Stories (2 kartu foto tinggi) | **Tantangan**: kartu "Daily Challenge" & "Proyek Minggu Ini" berilustrasi |
| Suggestions (avatar, nama, tombol Follow) | **Rekomendasi Materi**: ikon track, judul materi, tombol hitam **"Mulai"** |
| Recommendations (bentuk-bentuk kategori) | **Jelajahi Topik**: HTML, CSS, JavaScript, React, dan lainnya dalam bentuk scalloped / circle / squircle |
| Avatar mengambang di tepi shell | **Gelembung logo teknologi** (HTML5, JS, React, Python, dan lainnya) mengambang di tepi shell dengan animasi melayang |

---

## 3. Design Tokens

### 3.1 Warna

```css
:root {
  /* Background & surface */
  --bg-backdrop-from: #E8E6F0;   /* gradient backdrop di belakang shell */
  --bg-backdrop-to:   #D9DFEB;
  --surface:          #FFFFFF;   /* app shell & kartu putih */
  --surface-muted:    #F5F5F8;   /* input, area composer */
  --surface-sunken:   #EFEFF4;

  /* Teks */
  --text-primary:   #111113;
  --text-secondary: #52525B;     /* body sekunder */
  --text-muted:     #71717A;     /* meta: waktu, stats (lolos 4.5:1 di atas putih) */
  --text-on-dark:   #FFFFFF;

  /* Aksen utama: HITAM */
  --ink:            #0F0F10;     /* pill aktif, tombol utama, badge angka */
  --ink-hover:      #2A2A2E;

  /* Pastel (background kartu) */
  --pastel-blue:    #DCE8FB;
  --pastel-cream:   #FFF3D6;
  --pastel-pink:    #FCE1EC;
  --pastel-purple:  #E9DEFC;
  --pastel-mint:    #D9F4E6;
  --pastel-peach:   #FFE4D6;
  --pastel-cyan:    #D8F1F7;

  /* Aksen jenuh (ikon, pill aksi, bentuk kategori) */
  --accent-pink:    #F48FB6;     /* pill "Lanjut +20 XP" */
  --accent-purple:  #B79AF5;
  --accent-blue:    #7FA8F0;
  --accent-yellow:  #F7C948;
  --accent-green:   #4CC38A;
  --accent-orange:  #F59A5B;

  /* Status */
  --success: #1F9D60;  --success-bg: #D9F4E6;
  --error:   #D6336C;  --error-bg:   #FCE1EC;
  --warning: #B7791F;  --warning-bg: #FFF3D6;
  --info:    #2F6FDB;  --info-bg:    #DCE8FB;

  /* Garis (dipakai sangat jarang) */
  --border:        #E7E7EE;
  --border-dashed: #D4D4DC;     /* kartu "Install" bergaris putus-putus */
}
```

### 3.2 Warna per Track

Setiap track punya **pasangan pastel (background kartu) + aksen (ikon/progress)**. Pakai secara konsisten di seluruh situs.

| Track | Pastel | Aksen |
|---|---|---|
| Mulai Ngoding | `--pastel-mint` | `--accent-green` |
| HTML | `--pastel-peach` | `#E8622C` |
| CSS | `--pastel-blue` | `#2F6FDB` |
| JavaScript | `--pastel-cream` | `#C99A06` |
| TypeScript | `--pastel-blue` | `#3178C6` |
| Struktur Data & Algoritma | `--pastel-purple` | `#7C5CE0` |
| Python | `--pastel-cream` | `#3776AB` |
| SQL & Database | `--pastel-mint` | `#1F9D60` |
| React / Next.js | `--pastel-cyan` | `#0EA5C6` |
| Node.js | `--pastel-mint` | `#3C873A` |
| PHP / Laravel | `--pastel-pink` | `#E3342F` |
| Rust | `--pastel-peach` | `#B7410E` |
| Go | `--pastel-cyan` | `#00ADD8` |
| Git / DevOps | `--pastel-peach` | `#F05032` |

### 3.3 Tipografi

- **UI & body**: `Plus Jakarta Sans` (Google Fonts, buatan desainer Indonesia, cocok sama identitas). Weight 400, 500, 600, 700, 800.
- **Kode**: `JetBrains Mono` (Google Fonts). Weight 400, 600.
- Load lewat `next/font/google`.

| Token | Size / Line height | Weight | Pemakaian |
|---|---|---|---|
| `display` | 56 / 1.05 (mobile 40) | 800 | Hero landing |
| `h1` | 36 / 1.15 (mobile 28) | 800 | Judul materi |
| `h2` | 24 / 1.25 | 800 | Judul section ("Lanjutkan Belajar") |
| `h3` | 20 / 1.3 | 700 | Judul widget ("Tantangan", "Rekomendasi") |
| `title` | 16 / 1.4 | 700 | Judul kartu, nama |
| `body-lg` | 17 / 1.7 | 400 | Isi materi (prose) |
| `body` | 15 / 1.6 | 400–500 | Teks umum, nav |
| `small` | 13 / 1.5 | 500 | Meta, stats, tab |
| `tiny` | 11 / 1.4 | 600 | Label pill kecil, badge |
| `code` | 14 / 1.65 | 400 | Blok kode |

Letter spacing: judul `-0.02em`, body `0`.

### 3.4 Radius

| Token | Nilai | Pemakaian |
|---|---|---|
| `--radius-shell` | 32px | App shell |
| `--radius-card` | 24px | Kartu pastel, widget, composer |
| `--radius-media` | 16px | Gambar, preview kode di dalam kartu, blok kode |
| `--radius-input` | 14px | Input kotak |
| `--radius-pill` | 9999px | Tombol, nav aktif, chip, badge, input pill |

### 3.5 Spacing

Grid 4px. Skala: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.
- Padding shell: 32px (desktop), 20px (tablet)
- Padding kartu: 24px
- Gap antar kartu feed: 16px
- Gap antar kolom: 32px

### 3.6 Bayangan

```css
--shadow-shell:  0 40px 80px -20px rgba(40, 36, 70, 0.18), 0 8px 24px rgba(40, 36, 70, 0.06);
--shadow-float:  0 12px 28px rgba(20, 20, 40, 0.16);   /* avatar/bubble mengambang, composer */
--shadow-card-hover: 0 16px 32px -8px rgba(20, 20, 40, 0.12);
--ring-avatar:   0 0 0 4px #FFFFFF;                     /* ring putih tebal di avatar */
```
Kartu pastel dalam keadaan diam **tidak memakai bayangan** (flat). Bayangan baru muncul saat hover.

---

## 4. Komponen

### 4.1 AppShell
- Background `body`: `linear-gradient(135deg, var(--bg-backdrop-from), var(--bg-backdrop-to))`.
- Shell: `max-width: 1360px`, `margin: 40px auto`, `background: var(--surface)`, `border-radius: var(--radius-shell)`, `box-shadow: var(--shadow-shell)`, `position: relative` (supaya elemen mengambang bisa keluar dari tepinya, **jangan `overflow: hidden`**).
- Grid: `grid-template-columns: 240px minmax(0, 1fr) 300px; gap: 32px; padding: 32px`.
- Mobile (<768px): margin 0, radius 0, tanpa shadow.

### 4.2 Sidebar (kolom kiri)
- **Header profil**: logo (52px, rounded) bertumpuk dengan avatar (64px, ring putih) seperti referensi. Di bawahnya nama (`title`), lalu level dan XP (`small`, muted), lalu XP bar (tinggi 6px, pill, track `--surface-sunken`, isi `--ink`).
- **Nav item**: tinggi 44px, padding 0 16px, gap ikon-teks 12px, radius pill, ikon 18px **filled**.
  - Default: teks `--text-primary` weight 500, background transparan.
  - Hover: background `--surface-muted`.
  - **Aktif: background `--ink`, teks dan ikon putih, weight 600.** Pill aktif berpindah dengan animasi `layoutId` (lihat bagian 6).
  - Badge angka: lingkaran 22px, `--ink`, teks putih `tiny`, rata kanan. Saat item aktif, badge berubah putih dengan teks hitam.
- **Kartu bawah**: border 1.5px dashed `--border-dashed`, radius 24, padding 24, isi di tengah: ilustrasi atau ikon 3D di squircle gradient pastel, judul "Install Coding Class" (`title`), dengan 1–2 bubble avatar mengambang di sudutnya.

### 4.3 Section Header + Tabs
- Kiri: judul `h2` ("Lanjutkan Belajar"). Kanan: tab berupa teks saja, gap 20px, `small`.
- Tab aktif: `--text-primary` weight 600. Tab tidak aktif: `--text-muted` weight 500. Tidak ada underline atau background; pergantian tab memakai crossfade.

### 4.4 LessonCard (kartu feed pastel)
- Background: pastel sesuai track, radius 24, padding 24, tanpa border dan tanpa shadow saat diam.
- **Header**: ikon track (40px, lingkaran putih berisi logo track) · nama modul (`title`) + meta "Terakhir dibuka 2 jam lalu" (`tiny`, muted) · tombol kebab di kanan (40px, lingkaran putih dengan border tipis).
- **Body**: deskripsi 1–3 baris (`body`). Topik yang disebut ditampilkan sebagai **link inline bergaris bawah dengan ikon kecil** (meniru mention @Silena di referensi), contoh: "Hari ini kamu belajar [flexbox] dan [grid]".
- **Media**: 1–3 preview (radius 16, tinggi 180px) berupa thumbnail hasil kode, potongan kode bergaya dark, atau ilustrasi. Layout seperti referensi: dua kecil dan satu lebar.
- **Footer**: stats berupa ikon + teks muted (ikon jam "12 menit" · ikon pensil "5 latihan" · "60% selesai"), dan di kanan **pill aksi pink** `--accent-pink` (teks putih atau hitam, `small` 600, tinggi 36px): "Lanjut +20 XP".
- Pill aksi boleh disertai **popover mini** berisi ikon reaksi seperti referensi. Di sini dipakai sebagai pemilih cepat: "Lanjut materi / Latihan / Bookmark".
- Seluruh kartu bisa diklik (link ke materi), pill aksi punya aksi sendiri.

### 4.5 Quick Playground Bar (meniru composer)
- Kartu `--surface-muted` radius 24, padding 20, **menonjol keluar dari bawah shell** (posisi sticky di bawah kolom tengah, `margin-bottom: -40px` pada desktop) dengan `--shadow-float`.
- Baris 1: avatar 36px + input pill putih "Tulis kode atau cari materi…" + ikon kanan.
- Baris 2: chip-chip ikon + teks (HTML, CSS, JS, Python, Publik/Privat ▾) dan tombol **"Jalankan"** hitam pill di kanan (tinggi 44, padding 0 28).

### 4.6 Kolom Kanan (widgets)
- **Tantangan** (meniru Stories): 2 kartu tinggi 150×190, radius 20, berisi ilustrasi atau gradient lembut, plus label pill putih di bawah ("Daily Challenge", "Proyek Minggu Ini") dengan ikon kecil.
- **Rekomendasi Materi** (meniru Suggestions): baris berisi ikon track (44px, lingkaran berwarna pastel) · judul 2 baris (`small` 600) · tombol **"Mulai"** pill hitam kecil (tinggi 30, `tiny`). Ditutup link "Lihat semua" (muted).
- **Jelajahi Topik** (meniru Recommendations): grid 2×2, setiap tile 110px dengan bentuk berbeda:
  1. **Scalloped circle** (lingkaran bergerigi) `--pastel-blue`: ikon + "HTML"
  2. **Lingkaran** `--accent-pink`: ikon + "CSS"
  3. **Lingkaran berisi gambar** dengan label: "JavaScript"
  4. **Squircle** (radius 24) `--accent-purple`: ikon + "React"
  - Bentuk scalloped dibuat dengan SVG path atau `clip-path`. Simpan sebagai komponen `<ShapeTile shape="scallop|circle|squircle|image">`.

### 4.7 Elemen Mengambang (decor)
- Gelembung 56–64px: lingkaran putih, `--ring-avatar` + `--shadow-float`, berisi logo teknologi (SVG). Diletakkan absolut di tepi shell (kiri tengah, kanan atas, kiri bawah), sebagian di luar shell.
- Animasi melayang pelan (lihat bagian 6). Disembunyikan di bawah 1024px. `aria-hidden="true"`.

### 4.8 Button
| Varian | Style |
|---|---|
| `primary` | bg `--ink`, teks putih, pill, tinggi 44 (sm 32, lg 52), weight 600; hover `--ink-hover` |
| `secondary` | bg putih, border 1px `--border`, teks hitam, pill |
| `soft` | bg `--surface-muted`, teks hitam, pill |
| `accent` | bg `--accent-pink`, teks `--ink`, pill (CTA XP) |
| `icon` | lingkaran 40px, bg putih, border 1px `--border` |
| `ghost` | transparan, teks muted, hover teks hitam |
Semua tombol: `active:scale(0.97)`, focus ring `0 0 0 3px #FFFFFF, 0 0 0 5px var(--ink)`.

### 4.9 Input
- Pill: tinggi 44, bg `--surface-muted`, tanpa border, padding 0 20; saat fokus bg putih + ring `--ink` 2px.
- Search Ctrl+K: modal radius 24, input besar 56px, hasil dikelompokkan (Materi, Referensi, Latihan) dengan ikon track. Item terpilih: bg `--surface-muted` + pill kecil "↵".

### 4.10 Code Block & Editor
- Blok kode di materi: **gelap** (bg `#17171C`, radius 16, padding 20), font JetBrains Mono 14, highlight memakai **Shiki** (tema gelap custom yang aksen warnanya diambil dari palet pastel). Header blok: label bahasa (pill kecil) + tombol Salin + tombol **"Coba Sendiri"** (pill putih kecil).
- Kontras gelap vs pastel sejalan dengan aksen hitam di desain.
- **TryIt / Playground**: panel kiri editor (CodeMirror, tema gelap yang sama), panel kanan preview (putih, radius 16). Toolbar: tab file (HTML/CSS/JS sebagai pill), tombol **Jalankan** (hitam, ⌘↵), Reset, Bagikan. Di mobile panel ditumpuk dengan tab Editor | Hasil.

### 4.11 Latihan
- Kartu soal pastel (warna track). Soal `title`, kode dengan **input kosong inline** (pill putih kecil di dalam blok kode gelap, lebar mengikuti jawaban).
- Pilihan ganda: opsi berupa kartu putih radius 16, tinggi ≥ 52. Terpilih: border 2px `--ink`. Benar: bg `--success-bg` + ikon centang. Salah: bg `--error-bg` + ikon silang + goyang (shake) singkat.
- Tombol "Cek Jawaban" hitam pill. Setelah benar: confetti + toast pill "+20 XP" yang melayang naik.

### 4.12 Lain-lain
- **Progress ring** (untuk track): SVG ring 48px, stroke 5, track `--surface-sunken`, isi aksen track.
- **Toast**: pill hitam, teks putih, muncul dari bawah tengah.
- **Empty state**: ilustrasi sederhana + 1 kalimat + tombol primary.
- **Skeleton**: blok `--surface-sunken` dengan shimmer pelan, mengikuti bentuk kartu asli.

---

## 5. Layout per Halaman

### 5.1 Dashboard `/dashboard` (persis struktur referensi)
```
┌──────────────────────── AppShell (putih, radius 32) ────────────────────────┐
│ [Sidebar 240]      │ [Lanjutkan Belajar   Untukmu Populer Terbaru] │ [Tantangan]   │
│  logo+avatar       │ ┌ LessonCard pastel biru ───────────────────┐ │  ▢ ▢          │
│  Nama, Level, XP   │ │ ikon · Modul · waktu              (⋮)     │ │ [Rekomendasi] │
│  ● Beranda (aktif) │ │ deskripsi + mention                       │ │  ○ judul [Mulai]
│  ○ Jalur Belajar   │ │ [img][img][  img lebar  ]                 │ │  ○ judul [Mulai]
│  ○ Latihan    (3)  │ │ stats ......................[Lanjut +20XP]│ │  ○ judul [Mulai]
│  ○ Playground      │ └───────────────────────────────────────────┘ │ [Jelajahi Topik]
│  ○ Referensi       │ ┌ LessonCard pastel krem ───────────────────┐ │  ✺  ●         │
│  ○ Sertifikat      │ └───────────────────────────────────────────┘ │  ◐  ▢         │
│  ○ Pengaturan      │ ┌ Quick Playground bar (menonjol ke bawah) ─┐ │               │
│  ┆Install card┆    │ └───────────────────────────────────────────┘ │               │
└─────────────────────────────────────────────────────────────────────────────┘
   (gelembung logo teknologi mengambang di tepi kiri dan kanan)
```

### 5.2 Landing `/`
- Shell yang sama, tanpa sidebar. Navbar di dalam shell: logo kiri, link tengah (Jalur Belajar, Referensi, Playground), tombol kanan "Masuk" (secondary) + "Mulai Gratis" (primary).
- **Hero**: headline `display`, contoh "Belajar ngoding, langsung praktik. **Gratis.**". Subjudul 1 kalimat. Dua CTA. Di sisi kanan, **komposisi kartu-kartu pastel bertumpuk dan miring sedikit** (LessonCard mini, potongan kode gelap, pill "+20 XP", badge streak) dengan gelembung logo teknologi melayang di sekitarnya.
- **Bento fitur** (grid 4 kolom, kartu pastel berbagai ukuran): Coba Langsung di Browser · Latihan Otomatis · Visualisasi Algoritma · XP & Streak · Roadmap Karier · Referensi Lengkap.
- **Daftar track**: tile `ShapeTile` berbagai bentuk, berjalan horizontal (marquee pelan, berhenti saat hover).
- **Cara belajar**: 3 langkah (Baca → Coba → Latihan) dengan kartu pastel bernomor.
- **CTA akhir**: kartu hitam besar (bg `--ink`, teks putih, radius 32) dengan tombol pill putih.
- Footer sederhana.

### 5.3 Halaman Materi `/belajar/[track]/[lesson]`
- Kolom kiri: **daftar isi track** (modul bisa dilipat, materi = nav item; materi aktif = pill hitam; selesai = ikon centang hijau kecil).
- Kolom tengah: breadcrumb kecil → `h1` → meta (durasi baca, level) → konten prose (max-width 720px, `body-lg`) → komponen TryIt, Callout, Quiz → kartu "Latihan bab ini" → navigasi Sebelumnya / Berikutnya (dua kartu pill besar).
- Kolom kanan: "Di halaman ini" (ToC, item aktif ditandai titik hitam), kartu progress track (ring), kartu "Laporkan kesalahan".
- Callout: kartu pastel radius 16 dengan ikon (Info = biru, Tips = mint, Awas = krem, Penting = pink).

### 5.4 Jalur Belajar `/belajar` & detail track `/belajar/[track]`
- Grid kartu track pastel (ikon besar, nama, jumlah materi, progress ring, tombol "Mulai/Lanjut").
- Detail: header kartu pastel besar warna track + daftar modul bergaya accordion berisi kartu putih.

### 5.5 Playground `/playground`
- Shell penuh tanpa kolom kanan. Sidebar bisa diciutkan menjadi ikon saja (72px). Editor dan preview dipisah resizable handle.

### 5.6 Latihan `/latihan` & `/latihan/[id]`
- List: filter chip (track, tipe, status) + kartu soal pastel.
- Detail: satu kartu soal besar di tengah, panel hasil test di bawah (test lulus = pill hijau, gagal = pill pink).

### 5.7 Referensi `/referensi/[lang]`
- Tabel bersih: baris putih radius 12 dengan hover `--surface-muted`, kolom: elemen/properti (font mono, pill), deskripsi, link "Contoh".

---

## 6. Animasi (Motion)

Library: **`motion`** (Framer Motion versi terbaru, import dari `motion/react`).

| Elemen | Animasi |
|---|---|
| Transisi halaman | fade + y 12px→0, 350ms, ease `[0.22, 1, 0.36, 1]` |
| Kartu feed / grid | stagger masuk 50ms per item, fade + y 16→0 |
| Hover kartu | y -4px + `--shadow-card-hover`, 200ms |
| Tombol | `whileTap={{ scale: 0.97 }}` |
| **Pill nav aktif** | `layoutId="nav-pill"`: pill hitam **meluncur** ke item baru (spring stiffness 400, damping 32) |
| Tab | crossfade konten 200ms, teks tab transisi warna |
| Gelembung mengambang | loop y 0→-8→0, durasi 5–7 detik (acak per gelembung), ease in-out |
| XP bar / progress ring | animasi dari 0 ke nilai saat masuk viewport, 800ms |
| Angka XP | count-up |
| Latihan benar | confetti (`canvas-confetti`, warna palet pastel) + toast "+20 XP" naik dan memudar |
| Latihan salah | shake x [0,-6,6,-4,4,0] 400ms |
| Popover reaksi | scale 0.9→1 + fade, origin bawah kanan |
| Landing hero | kartu bertumpuk masuk berurutan dengan sedikit rotasi; `whileInView` sekali untuk section lain |
| Marquee track | translateX loop, berhenti saat hover |
| Streak | ikon api pulse halus saat streak bertambah |

Aturan:
- **Halaman materi minim animasi.** Cukup transisi masuk halaman. Konten belajar harus fokus.
- Hormati `prefers-reduced-motion`: matikan loop, stagger, dan confetti, sisakan fade 150ms.
- Animasi hanya pada `transform` dan `opacity`.

---

## 7. Ikon & Ilustrasi

- **Ikon UI**: `@phosphor-icons/react`. Navigasi memakai `weight="fill"` (sesuai referensi yang memakai ikon solid). Ikon lain `weight="bold"` atau `regular`. Ukuran 18–20px.
- **Logo teknologi**: `simple-icons` (SVG, gratis) untuk HTML5, CSS, JS, React, Python, dan seterusnya.
- **Ilustrasi**: bentuk 3D lembut atau abstrak pastel (boleh SVG buatan sendiri, blob, atau ilustrasi gratis berlisensi bebas). Jangan memakai foto stok orang.
- **Tidak memakai emoji** di UI. Ganti dengan ikon.

---

## 8. Responsive

| Breakpoint | Perilaku |
|---|---|
| ≥ 1280px | 3 kolom penuh, gelembung mengambang aktif |
| 1024–1279px | Kolom kanan pindah ke bawah konten tengah (grid 2 kolom widget). Sidebar 220px |
| 768–1023px | Sidebar jadi rail ikon (72px) dengan tooltip. Kolom kanan di bawah. Gelembung disembunyikan |
| < 768px | Shell full-bleed (radius 0, margin 0). Sidebar diganti **bottom tab bar** (5 item: Beranda, Belajar, Latihan, Playground, Profil) berupa pill hitam mengambang di bawah. Top bar: logo + search + avatar. Quick Playground bar tidak menonjol keluar |

Touch target minimal 44px. Font body tidak kurang dari 15px di mobile.

---

## 9. Dark Mode (Fase 2)

Kontras dibalik, karakter tetap sama:
- Backdrop `#0B0B0E`, shell `#141418`, surface-muted `#1D1D23`.
- Teks primary `#F4F4F6`, muted `#A1A1AA`.
- `--ink` → **putih** (`#F4F4F6`) dengan teks hitam: pill aktif dan tombol utama jadi putih.
- Pastel kartu diganti versi gelap ber-tint (contoh biru `#1B2537`, krem `#2E2818`, pink `#33202A`, ungu `#251F38`, mint `#17302A`). Teks di atasnya terang.
- Blok kode tetap gelap, diberi border 1px `#2A2A31` supaya terpisah dari surface.

---

## 10. Aksesibilitas

- Kontras teks ≥ 4.5:1. Jangan memakai abu-abu lebih terang dari `--text-muted` (#71717A) untuk teks.
- Semua elemen interaktif berupa `<button>` atau `<a>` asli, bisa dijangkau Tab, dan focus ring terlihat.
- Tombol ikon wajib punya `aria-label`. Decor (gelembung, ilustrasi) wajib `aria-hidden`.
- Warna tidak boleh jadi satu-satunya penanda (benar/salah juga memakai ikon dan teks).
- Editor kode bisa dipakai dengan keyboard. Sediakan shortcut keluar dari editor (Esc lalu Tab).
- `lang="id"` di `<html>`.

---

## 11. Do & Don't

**Do**
- ✅ Pastel untuk kartu, hitam untuk aksi utama.
- ✅ Sudut membulat besar di mana-mana.
- ✅ Ruang lega, tanpa garis pemisah.
- ✅ Elemen mengambang yang keluar dari shell, secukupnya.
- ✅ Setiap track konsisten memakai warnanya sendiri.

**Don't**
- ❌ Gradient terang atau neon, glassmorphism, border tebal.
- ❌ Lebih dari satu tombol hitam besar dalam satu kartu.
- ❌ Teks abu-abu terlalu terang.
- ❌ Animasi berlebihan di halaman materi.
- ❌ Emoji sebagai ikon UI.
- ❌ Shadow di kartu pastel saat diam.
