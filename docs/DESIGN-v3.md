# DESIGN v3: Coding Class ("IDE")

> Referensi visual utama: `docs/design-reference.png` (dashboard v3). Desain sebelumnya diarsipkan: v1 (pastel) di `DESIGN-v1.md`, v2 (dashboard e-learning teal) di `DESIGN-v2.md`. Keduanya tidak dipakai lagi.

## 1. Arah

- **Produk**: platform belajar coding gratis berbahasa Indonesia. Baca materi singkat, langsung coba kode, kerjakan latihan.
- **Karakter**: seperti membuka editor kode sendiri. Serius, tapi tetap ramah untuk pemula.
- **Dunia**: IDE dan terminal: explorer file, tab editor, prompt `$`, komentar `//`, status bar.
- **Momen**: (1) panel `sesi.sh` di dashboard yang memberi tahu "jalankan" materi berikutnya, (2) `progres.json` berisi angka asli, (3) hero landing berupa program kecil beserta keluarannya.
- **Signature**: `Panel`, yaitu jendela editor dengan nama file di tab header (`src/components/ui/Panel.tsx`). Dipakai untuk semua wadah utama.

## 2. Aturan keras

1. **Tema gelap saja.** `color-scheme: dark`. Tidak ada mode terang.
2. **Struktur IDE konsisten**: sidebar = explorer (nav tampil sebagai nama file), top bar = path rute (`~/belajar/html`), status bar hijau di bawah (desktop) berisi level, XP, dan streak asli.
3. **Angka harus asli.** Semua angka berasal dari progres pengguna atau konten.
4. **Tidak ada ilustrasi karakter.** Visual = kode, teks, dan ikon. Maskot latihan adalah wajah teks (`(•‿•)`, `(•_•)?`, `\(^o^)/`).
5. **Tidak ada glow, gradien teks, atau bayangan dekoratif.** Kedalaman dari garis tipis (`--border`, `--border-strong`).
6. Elemen dekoratif ala terminal (`$`, `//`, ekstensi file, `#` di judul) disembunyikan dari pembaca layar (`aria-hidden` atau `content: "…" / ""`).

## 3. Token (`src/styles/globals.css`)

| Token | Nilai | Pemakaian |
|---|---|---|
| `--page` | `#0B0D12` | Sidebar, chrome, latar blok kode |
| `--surface` | `#101319` | Area konten, panel |
| `--surface-muted` / `--surface-sunken` | `#171B23` / `#1E232D` | Hover, input, track progres |
| `--border` / `--border-strong` | `#262C37` / `#343B48` | Garis; strong untuk hover dan "terangkat" |
| `--text-primary / secondary / muted` | `#E6E8EE / #B0B7C5 / #8B94A6` | Muted lolos 5:1 di semua permukaan |
| `--text-on-accent` | `#08130E` | Teks di atas warna aksen terang |
| `--teal-*` | hijau fosfor, `-700` `#7CE8B0` | Warna utama: tombol utama, status bar, kursor |
| `--coral-*` | `-700` `#FF9478` | Aksi sekunder, keyword di kode |
| `--sun-*` | `-700` `#F7CD66` | Angka, JSON value |
| `--sky-*` | `-700` `#7DB9FF` | Key JSON, fungsi, identitas track |

**Skala nada dibalik untuk tema gelap**: `-50` = tint gelap untuk latar, `-700/-800` = tinta terang untuk teks dan tombol terisi (teks di atasnya `text-on-accent`). Nama token (`teal`, `coral`, …) dipertahankan agar API komponen tidak berubah.

- **Font**: judul (h1–h3, `text-display`, `text-h*`) memakai JetBrains Mono 700 dengan tracking rapat. Teks bacaan tetap Plus Jakarta Sans. Tombol, label, meta, dan nav memakai mono.
- **Radius**: control 6, card 8, panel 10, banner 12.
- **Bayangan**: `--shadow-sm` adalah garis 1px `--border-strong`, bukan bayangan. `--shadow-menu` untuk menu/dialog.
- **Nada di kartu**: `Card tone` = garis atas 2px berwarna tinta nada (seperti tab aktif), bukan kartu berwarna penuh.

## 4. Layout

- **App shell**: sidebar explorer 240px (rail 72px di < 1024px dan di halaman materi/playground), top bar sticky 56px (path + cari + profil), status bar 28px fixed di bawah (≥ 768px). Di bawah 768px: bottom tab bar penuh.
- **Dashboard**: `sesi.sh` (materi berikutnya + tombol) di samping `progres.json`. Di bawahnya tiga kolom: `jalur/` (bar progres ASCII `■□`), `aktivitas.log` (7 sel per hari, angka ditulis di sel), `antrean.txt` (materi berikutnya).
- **Landing**: navbar, hero (teks kiri, `halo.js` + keluaran kanan), daftar `jalur-belajar/` ala `ls`, demo editor asli, latihan asli, CTA hijau penuh, footer.
- **Halaman jalur**: modul sebagai folder yang bisa dibuka, materi bernomor `1.1`, `1.2`.

## 5. Interaksi

- Hover: permukaan lebih terang (150ms). Tekan: scale 0.98. Masuk halaman: fade + naik sekali (CSS).
- Kursor blok berkedip (`animate-blink`, step timing) hanya di hero dan `sesi.sh`. Mati saat `prefers-reduced-motion`.
- Angka XP dan progres ber-tween saat berubah. Confetti + toast saat latihan benar; maskot teks berganti ekspresi.
