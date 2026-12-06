# CONTENT GUIDE — Coding Class

> Aturan menulis materi dan latihan supaya semua konten konsisten.
> Dipakai oleh manusia maupun Claude Code saat membuat konten.

---

## 1. Gaya Bahasa

- **Bahasa Indonesia santai tapi sopan.** Sapa pembaca dengan **"kamu"**, bukan "Anda" dan bukan "lu/gue".
- Kalimat pendek. Satu paragraf memuat satu ide, maksimal 3–4 kalimat.
- **Istilah teknis tetap dalam bahasa Inggris** (function, array, loop, props) dan dijelaskan saat pertama kali muncul. Contoh: "*array* (kumpulan data dalam satu variabel)". Jangan memaksakan terjemahan yang aneh (jangan menulis "fungsi panah" untuk *arrow function*).
- Jelaskan **kenapa**, bukan cuma **bagaimana**.
- Pakai analogi sehari-hari yang dekat dengan pembaca Indonesia: warung, ojol, antre di bank, rak buku perpustakaan.
- Hindari kata "gampang", "jelas", atau "tinggal". Yang mudah buat penulis belum tentu mudah buat pemula.
- Contoh data memakai nama dan konteks lokal: Budi, Siti, Jakarta, harga dalam Rupiah.

## 2. Template Materi

````mdx
---
title: Heading & Paragraf
description: Cara membuat judul dan paragraf di HTML.
track: html
module: Teks & Format
order: 3
duration: 8
level: pemula
exercises: [html-heading-01, html-heading-02, html-heading-03]
tags: [heading, paragraf, h1, p]
updatedAt: 2026-12-06
---

<!-- 1. Pembuka: 1–2 kalimat, apa yang akan dipelajari dan kenapa penting -->
Setiap halaman web butuh judul dan teks. Di materi ini kamu akan belajar
membuat keduanya dengan tag `<h1>` sampai `<h6>` dan `<p>`.

## Heading

<!-- 2. Penjelasan konsep -->
...

<!-- 3. Contoh yang bisa dicoba -->
<TryIt>
```html
<h1>Ini Heading 1</h1>
<h2>Ini Heading 2</h2>
```
</TryIt>

<!-- 4. Catatan penting -->
<Callout type="tip">
Pakai hanya satu `<h1>` per halaman. Ini bagus untuk SEO dan aksesibilitas.
</Callout>

## Paragraf
...

## Ringkasan
<!-- 5. 3–5 poin -->
- `<h1>`–`<h6>` untuk judul, `<h1>` paling penting.
- `<p>` untuk paragraf.
- ...

## Latihan
<!-- 6. Latihan -->
<Exercise id="html-heading-01" />
<Exercise id="html-heading-02" />
````

Aturan:
- Panjang ideal 600–1.200 kata. Kalau lebih panjang, pecah jadi dua materi.
- Minimal **1 `<TryIt>`** jika runner track mendukung. Kalau tidak, gunakan `<CodeTabs>` + `<Output>`.
- Minimal **2 latihan** per materi.
- Setiap contoh kode harus **benar dan bisa dijalankan**.
- Heading di dalam materi mulai dari `##`, karena `#` dipakai untuk judul halaman.

## 3. Komponen MDX

| Komponen | Pemakaian |
|---|---|
| `<TryIt>` | Bungkus blok kode. Akan muncul tombol "Coba Sendiri". Props: `runner` (default sesuai track), `height`, `files` (untuk HTML/CSS/JS terpisah) |
| `<CodeTabs>` | Kode yang sama dalam beberapa bahasa (contoh: JS dan Python di track DSA) |
| `<Output>` | Output statis untuk bahasa yang tidak bisa dijalankan di browser |
| `<Callout type="info|tip|warning|important">` | Catatan. Paling banyak 2–3 per materi |
| `<KeyTerm term="..." >` | Istilah dengan tooltip definisi |
| `<Quiz>` | Kuis pilihan ganda singkat di tengah materi |
| `<Exercise id="..." />` | Menyisipkan latihan dari `content/exercises` |
| `<Visualizer type="..." data={[...]} />` | Visualisasi DSA (Fase 2) |
| `<Steps>` | Langkah bernomor (setup, instalasi) |
| `<Chat>` + `<Say who="bit|kamu|komputer">` | Percakapan pendek yang menjelaskan ide. Bit = mentor, kamu = karakter pembaca, komputer = pesan error/output. 2–4 baris |
| `<Flow>` + `<FlowStep icon="..." title="...">` | Proses atau urutan sebagai kartu berpanah. 3–4 langkah. Ikon: lihat `FLOW_ICONS` di `src/components/lesson/Flow.tsx` |
| `<Compare>` + `<Side title tone good>` | Dua hal berdampingan (VS). `good` = daftar ✓, `good={false}` = daftar ✗ |
| `<Scene action="..." say="...">` | Momen bergambar: karakter memperagakan sesuatu. Isi (caption) wajib menjelaskan maknanya |
| `<Recap>` | Bungkus daftar di bagian Ringkasan, tampil sebagai kartu quest log |

### Aturan visual (v4)

Materi harus terasa seperti main game, bukan membaca buku.

- **Setiap bagian `##` punya minimal satu visual** (Chat, Flow, Compare, Scene, TryIt, atau Steps).
- **Paling banyak 2 paragraf pendek berturut-turut** sebelum ada visual atau kode.
- Satu paragraf maksimal 2–3 kalimat. Target total teks bacaan ±300 kata per materi.
- Penjelasan konsep baru dimulai dari Chat atau Scene (analogi), baru istilah teknisnya.
- Gambar hanya dekorasi. Semua informasi tetap ada sebagai teks (isi Chat, judul FlowStep, caption Scene).
- Contoh acuan: `content/lessons/mulai-ngoding/01-kenalan-dunia-coding/01-apa-itu-programming.mdx`.

Contoh `<TryIt>` dengan beberapa file:
```mdx
<TryIt files={{
  "index.html": "<button id=\"btn\">Klik aku</button>",
  "style.css": "button { padding: 12px 24px; }",
  "script.js": "btn.onclick = () => alert('Halo!')"
}} />
```

## 4. Latihan

### Jenis & proporsi per materi
- **Kuis pilihan ganda** (cek pemahaman konsep): 1–2
- **Isi bagian kosong** (gaya W3Schools): 1–2
- **Coding challenge** (dengan test): 1, mulai dari pertengahan modul
- **Mini project** di akhir modul

### Aturan
- Satu latihan menguji **satu konsep** saja.
- Soal harus bisa dijawab hanya dari materi saat itu dan materi sebelumnya.
- Kuis: 4 opsi, 1 benar. Pengecoh harus masuk akal (kesalahan umum pemula). Setiap opsi punya **penjelasan** kenapa benar atau salah.
- Isi bagian kosong: terima variasi yang wajar (huruf besar/kecil untuk tag HTML, spasi, kutip tunggal atau ganda).
- Coding challenge: minimal 3 test (kasus normal, kasus tepi, kasus kosong). `solution` **wajib lulus semua test** (dicek oleh `content:check`).
- Setiap latihan punya `hint` yang ditulis manual: mengarahkan tanpa membocorkan jawaban.
- ID latihan: `<track>-<topik>-<nomor>`, contoh `css-flexbox-03`.

### Contoh kuis
```ts
defineExercise({
  id: "js-variabel-01",
  track: "javascript",
  type: "quiz",
  title: "const atau let?",
  prompt: "Variabel mana yang nilainya TIDAK BISA diganti setelah dibuat?",
  options: [
    { text: "let", correct: false, explain: "let bisa diisi ulang." },
    { text: "const", correct: true, explain: "const tidak bisa diisi ulang setelah dideklarasikan." },
    { text: "var", correct: false, explain: "var bisa diisi ulang dan sebaiknya dihindari." },
    { text: "Semuanya bisa diganti", correct: false, explain: "const tidak bisa diisi ulang." },
  ],
  xp: 20,
});
```

## 5. Penamaan File & URL
- Folder modul: `NN-nama-modul` (contoh `05-flexbox`), file materi: `NN-nama-materi.mdx`.
- Slug memakai **huruf kecil, bahasa Indonesia, dan tanda hubung**. Contoh: `/belajar/css/flexbox/justify-content`.
- Angka urutan dipakai untuk mengurutkan dan **tidak muncul** di URL.

## 6. Checklist Sebelum Publish
- [ ] Frontmatter lengkap dan valid
- [ ] Ada pembuka, penjelasan, contoh, ringkasan, dan latihan
- [ ] Semua kode sudah dicoba dan berjalan
- [ ] Minimal 1 TryIt (jika didukung) dan 2 latihan
- [ ] Istilah teknis dijelaskan saat pertama kali muncul
- [ ] Tidak ada typo; bahasa santai dan konsisten memakai "kamu"
- [ ] Link ke materi sebelum dan sesudah benar
- [ ] `pnpm content:check` lulus

## 7. Sumber Akurasi
Selalu cek dokumentasi resmi sebagai sumber kebenaran: MDN (HTML/CSS/JS), react.dev, laravel.com/docs, doc.rust-lang.org/book, docs.python.org, postgresql.org/docs. Tulis ulang dengan kata-kata sendiri; **jangan menyalin teks** dari W3Schools, MDN, atau situs lain.
