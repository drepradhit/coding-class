# DESIGN v2: Coding Class

> Referensi visual utama: `docs/design-reference.png` (dashboard e-learning teal, coral, kuning). Desain v1 (pastel, shell melayang) diarsipkan di `DESIGN-v1.md` dan tidak dipakai lagi.
> Dial: ENERGY 2 / RHYTHM 2 / MOTION 2.

## 1. Arah

- **Produk**: platform belajar coding gratis berbahasa Indonesia. Baca materi singkat, langsung coba kode, kerjakan latihan.
- **Karakter**: hangat, semangat, rapi.
- **Dunia**: ruang kelas dan meja belajar, digambar sebagai ilustrasi flat.
- **Momen**: (1) banner dashboard berisi ilustrasi karakter dan progres asli, (2) editor kode gelap, (3) karakter yang bereaksi saat latihan benar atau salah.
- **Signature**: ubin ikon track berwarna lembut (seperti ubin huruf di referensi), dipakai konsisten di semua daftar.

## 2. Aturan keras

1. **Tidak ada elemen melayang.** Tidak ada gelembung logo, kartu miring, atau animasi loop dekoratif. Karakter selalu berada **di dalam** wadah (banner, kartu sidebar, kartu latihan, empty state), menempel di dasar wadahnya.
2. **Ilustrasi karakter** dibuat sendiri sebagai SVG di `src/components/illustrations/`, gaya flat, palet di bawah. Karakter berkulit sawo matang, salah satunya berhijab. Tidak memakai foto orang.
3. **Angka harus asli.** Tidak ada statistik seperti "65.000+ siswa". Angka di dashboard berasal dari progres pengguna.
4. **Pill hanya untuk tag kecil, badge, dan avatar.** Tombol memakai radius control.

## 3. Token

| Token | Nilai | Pemakaian |
|---|---|---|
| `--page` | `#F6F7F9` | Sidebar, latar halaman |
| `--surface` | `#FFFFFF` | Area konten, kartu |
| `--surface-muted` | `#F3F4F7` | Input, hover |
| `--surface-sunken` | `#E9ECF1` | Track progress, skeleton |
| `--border` | `#E6E8EE` | Garis tipis |
| `--text-primary` | `#1D2440` | Teks utama (navy) |
| `--text-secondary` | `#4B5470` | Teks sekunder |
| `--text-muted` | `#646C88` | Meta (lolos 4.5:1 di putih dan `--page`) |
| `--teal-50 / 300 / 400 / 500 / 700` | `#E6F4F1 / #A7D8CE / #74BFB0 / #4FA897 / #2A7D6D` | Warna utama. 700 untuk tombol utama dan teks, 400 untuk banner (teks navy) |
| `--coral-50 / 400 / 500 / 700` | `#FDECE7 / #F48A72 / #EE6A4F / #C4452D` | Aksen aksi. 700 untuk tombol aksi, 500 untuk kartu statistik (teks navy) |
| `--sun-50 / 400 / 700` | `#FEF5DD / #F5BE45 / #8A6100` | Sorotan sekunder. Teks di atas sun-400 selalu navy |
| `--sky-50 / 500 / 700` | `#E7EEFA / #5B8BDB / #3A6FC4` | Hanya untuk identitas track (CSS, TS, React, Go) dan callout info |

Satu jalur hanya memakai satu nada (teal, coral, sun, sky): ubin `-50` + ikon `-700`.

- **Font**: Plus Jakarta Sans (400, 500, 600), JetBrains Mono untuk kode. Judul 600, tidak ada 800.
- **Radius**: control 10, kartu 16, panel 20, banner 24, pill hanya untuk tag/badge/avatar.
- **Bayangan**: hanya `--shadow-sm` (nav aktif, kartu yang di-hover, menu). Kartu diam memakai border tipis.
- **Spasi**: grid 4px. Sidebar 248px, padding konten 32 (desktop), 20 (mobile).

## 4. Layout

- **App shell**: full layar. Sidebar `--page` di kiri (logo, cari, nav, kartu Tantangan Harian berilustrasi). Konten putih dengan top bar (judul halaman, profil). Nav aktif = kartu putih dengan `--shadow-sm` dan ikon teal (seperti referensi). Di bawah 1024px sidebar menjadi rail ikon; di bawah 768px menjadi bottom tab bar putih yang menempel penuh di bawah layar.
- **Dashboard**: banner teal berisi materi terakhir, tombol Lanjutkan, 3 angka progres asli, dan ilustrasi karakter di kanan. Di bawahnya tiga kolom: Jalur Belajar (daftar ubin + tombol), Aktivitas (grafik 7 hari dari progres asli + 2 kartu angka coral/kuning), Materi Berikutnya (daftar + tombol Mulai).
- **Landing**: navbar, hero split (teks kiri, panel teal berilustrasi kanan), daftar jalur, demo editor asli yang bisa dijalankan, CTA coral berilustrasi, footer.

## 5. Interaksi

- Karakter latihan (`Mascot`) berganti pose: diam, berpikir (jawaban salah), senang (jawaban benar).
- Hover: perubahan warna/permukaan cepat (150ms). Tekan: scale 0.98. Masuk halaman: fade + naik 8px sekali (CSS).
- Angka XP dan progres ber-tween saat berubah. Confetti + toast saat latihan benar.
- Hormati `prefers-reduced-motion`.
