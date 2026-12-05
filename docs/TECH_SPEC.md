# TECH SPEC — Coding Class

> Arsitektur, stack, struktur folder, data model, dan cara kerja code runner.
> Prinsip: **gratis, tanpa AI, tanpa server untuk eksekusi kode, statis sebisa mungkin.**

---

## 1. Stack

| Bagian | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript (strict)** | SSG untuk ribuan halaman materi, SEO bagus, gratis di Vercel |
| Styling | **Tailwind CSS v4** + CSS variables dari `DESIGN.md` | Cepat, token terpusat |
| UI primitives | **shadcn/ui** (Radix), disesuaikan dengan desain | Aksesibel, bisa diubah penuh |
| Animasi | **motion** (`motion/react`) + `canvas-confetti` | Sesuai `DESIGN.md` bagian 6 |
| Ikon | `@phosphor-icons/react`, `simple-icons` | Gratis, ada varian filled |
| Konten | **MDX** di repo, diproses oleh **Velite** (atau Content Collections) | Type-safe, statis, tanpa CMS berbayar |
| Highlight kode | **Shiki** (build time) | Hasil rapi, tanpa JS di client |
| Editor | **CodeMirror 6** (`@uiw/react-codemirror`) | Ringan, bagus di mobile |
| Runner HTML/CSS/JS | `iframe sandbox` + `srcdoc` | Gratis, aman, instan |
| Runner JS (tes) | **Web Worker** + timeout | Mencegah infinite loop membekukan tab |
| Runner React | **Sandpack** (`@codesandbox/sandpack-react`) | Bundler gratis |
| Runner Python | **Pyodide** (Web Worker, lazy-load) | Python asli di browser |
| Runner SQL | **sql.js** (SQLite wasm) | SQL interaktif di browser |
| Runner PHP (Fase 3) | **php-wasm** | PHP dasar di browser |
| Search | **Pagefind** (index statis saat build) | Gratis, tanpa server |
| Auth & DB (Fase 2) | **Supabase** (free tier) | Auth GitHub/Google, Postgres, RLS |
| State client | **Zustand** + persist ke localStorage | Progress tanpa login |
| Validasi | **Zod** | Frontmatter, data latihan, form |
| OG image | `next/og` | Gambar share otomatis per materi |
| PWA (Fase 2) | **Serwist** | Service worker, offline |
| Test | **Vitest** (unit), **Playwright** (e2e) | |
| Lint/format | ESLint + Prettier | |
| Hosting | **Vercel Hobby** (alternatif: Cloudflare Pages) | Gratis |
| Analytics | Vercel Analytics (free) atau Umami | Ramah privasi |

> ❌ Dilarang: SDK AI (OpenAI, Anthropic, dan lainnya), layanan berbayar, code runner berbasis server (Judge0, Piston, dan sejenisnya).
> Gunakan versi stabil terbaru dari setiap library dan cek dokumentasi resminya sebelum memakai API-nya.

---

## 2. Struktur Folder

```
coding-class/
├── CLAUDE.md
├── docs/                      # PRD, DESIGN, TECH_SPEC, CURRICULUM, CONTENT_GUIDE, design-reference.png
├── content/
│   ├── tracks/                # 1 file per track (meta)
│   │   ├── html.mdx
│   │   └── ...
│   ├── lessons/
│   │   ├── html/
│   │   │   ├── 01-pengenalan/            # modul
│   │   │   │   ├── 01-apa-itu-html.mdx   # materi
│   │   │   │   └── 02-struktur-dokumen.mdx
│   │   │   └── ...
│   │   └── css/ ...
│   ├── exercises/
│   │   └── html/
│   │       └── html-heading-01.ts        # definisi latihan (Zod-validated)
│   ├── reference/
│   │   ├── html-tags.json
│   │   ├── css-properties.json
│   │   └── js-methods.json
│   └── roadmaps/
├── public/
│   ├── icons/ illustrations/
│   └── workers/               # file worker jika diperlukan
├── src/
│   ├── app/
│   │   ├── (marketing)/page.tsx                  # landing
│   │   ├── (app)/layout.tsx                      # AppShell 3 kolom
│   │   ├── (app)/dashboard/page.tsx
│   │   ├── (app)/belajar/page.tsx                # daftar track
│   │   ├── (app)/belajar/[track]/page.tsx
│   │   ├── (app)/belajar/[track]/[...lesson]/page.tsx
│   │   ├── (app)/latihan/page.tsx
│   │   ├── (app)/latihan/[id]/page.tsx
│   │   ├── (app)/playground/page.tsx
│   │   ├── (app)/referensi/[lang]/page.tsx
│   │   ├── (app)/referensi/[lang]/[item]/page.tsx
│   │   ├── (app)/pengaturan/page.tsx
│   │   ├── sitemap.ts  robots.ts  not-found.tsx
│   │   └── api/og/route.tsx
│   ├── components/
│   │   ├── ui/                 # button, input, pill, badge, dialog (shadcn yang sudah disesuaikan)
│   │   ├── shell/              # AppShell, Sidebar, NavItem, RightRail, BottomTabBar, FloatingBubbles
│   │   ├── dashboard/          # LessonCard, QuickPlaygroundBar, ChallengeCards, RecommendList, ShapeTile
│   │   ├── lesson/             # LessonLayout, Toc, PrevNext, Callout, mdx-components.tsx
│   │   ├── code/               # CodeBlock, TryIt, Editor, Preview, ConsolePanel
│   │   ├── exercise/           # Quiz, FillBlank, CodeChallenge, TestResults, Feedback
│   │   ├── visualizer/         # (Fase 2) SortingVisualizer, StackVisualizer, TreeVisualizer...
│   │   ├── search/             # CommandPalette
│   │   └── marketing/          # Hero, Bento, TrackMarquee, Steps, FinalCTA
│   ├── lib/
│   │   ├── content.ts          # helper ambil track/lesson/exercise
│   │   ├── runners/            # html.ts, js-worker.ts, python.ts, sql.ts
│   │   ├── progress/           # store.ts (zustand), xp.ts, streak.ts
│   │   ├── supabase/           # (Fase 2) client.ts, sync.ts
│   │   └── utils.ts
│   ├── styles/globals.css      # tokens dari DESIGN.md
│   └── types/
├── tests/ (unit + e2e)
├── velite.config.ts
└── package.json
```

---

## 3. Model Konten

### 3.1 Track (`content/tracks/*.mdx`)
```yaml
---
slug: html
title: HTML
description: Bahasa dasar untuk membuat struktur halaman web.
color: peach            # key pastel dari DESIGN.md
accent: "#E8622C"
icon: html5             # nama simple-icons
level: pemula
order: 1
phase: 1
runner: html            # html | js | python | sql | react | php | static
prerequisites: []
---
```

### 3.2 Lesson (`content/lessons/<track>/<NN-modul>/<NN-slug>.mdx`)
```yaml
---
title: Heading & Paragraf
description: Cara membuat judul dan paragraf di HTML.
track: html
module: Teks & Format
order: 3
duration: 8             # menit
level: pemula
exercises: [html-heading-01, html-heading-02]
tags: [heading, paragraf, h1]
updatedAt: 2026-12-06
---
```

### 3.3 Exercise (`content/exercises/<track>/<id>.ts`)
```ts
import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-heading-01",
  track: "html",
  type: "fill-blank",            // "quiz" | "fill-blank" | "code-challenge" | "project"
  title: "Lengkapi heading terbesar",
  prompt: "Isi bagian kosong supaya teks menjadi heading paling besar.",
  code: "<[[0]]>Halo Dunia</[[1]]>",
  answers: [["h1"], ["h1"]],       // setiap blank boleh punya beberapa jawaban benar
  hint: "Heading paling besar memakai angka paling kecil.",
  xp: 20,
});
```
Contoh `code-challenge` (JS):
```ts
defineExercise({
  id: "js-sum-array-01",
  type: "code-challenge",
  runner: "js",
  starter: "function jumlah(arr) {\n  // tulis kodemu di sini\n}",
  tests: [
    { name: "jumlah([1,2,3]) = 6", call: "jumlah([1,2,3])", expect: 6 },
    { name: "array kosong = 0", call: "jumlah([])", expect: 0 },
  ],
  hint: "Coba pakai loop atau method reduce.",
  solution: "function jumlah(arr){ return arr.reduce((a,b)=>a+b,0) }",
  xp: 30,
});
```
Contoh `code-challenge` (HTML/CSS) memakai pengecekan DOM:
```ts
tests: [
  { name: "Ada elemen <nav>", dom: { selector: "nav", exists: true } },
  { name: "Link berwarna merah", dom: { selector: "a", style: { color: "rgb(255, 0, 0)" } } },
]
```

### 3.4 Komponen MDX yang tersedia
`<TryIt>`, `<CodeTabs>`, `<Callout type="info|tip|warning|important">`, `<Quiz>`, `<Exercise id="..." />`, `<Output>` (output statis), `<Visualizer type="bubble-sort" />` (Fase 2), `<KeyTerm>`. Detail pemakaian ada di `CONTENT_GUIDE.md`.

---

## 4. Code Runners

Semua runner memakai interface yang sama:

```ts
interface Runner {
  id: "html" | "js" | "python" | "sql" | "react" | "php";
  load(): Promise<void>;                             // lazy-load (wasm, dan lainnya)
  run(input: RunInput, opts?: { timeoutMs?: number }): Promise<RunResult>;
  test?(input: RunInput, tests: Test[]): Promise<TestResult[]>;
}
```

| Runner | Cara kerja | Keamanan |
|---|---|---|
| **html** | Gabungkan HTML, CSS, dan JS menjadi `srcdoc` di `<iframe sandbox="allow-scripts">` (TANPA `allow-same-origin`). `console.*` diteruskan lewat `postMessage` ke ConsolePanel | Origin terisolasi. Debounce 400ms saat auto-run |
| **js** | Kode dijalankan di **Web Worker** baru. Console ditangkap. **Timeout 3 detik**, lalu `worker.terminate()` | Tidak bisa mengakses DOM utama |
| **python** | Pyodide dimuat di Worker hanya saat dibutuhkan, dan di-cache. stdout/stderr diteruskan | Timeout sama dengan worker; tampilkan "Menyiapkan Python…" |
| **sql** | sql.js di Worker. Setiap latihan membawa seed database (`CREATE` + `INSERT`). Hasil ditampilkan sebagai tabel | Database direset setiap kali run |
| **react** | Sandpack (template `react-ts`) | Bundler gratis CodeSandbox |
| **php** (Fase 3) | php-wasm di Worker | |
| **static** | Bahasa yang tidak bisa jalan di browser (Rust, Go, Java, Laravel): tampilkan kode + `<Output>` yang ditulis manual + tombol "Salin" + instruksi menjalankan secara lokal | — |

Penilaian `code-challenge`: hasil `call` dibandingkan dengan `expect` (deep equal). Untuk DOM, test dijalankan di dalam iframe lalu hasilnya dikirim lewat `postMessage`. Python memakai `assert`, SQL membandingkan result set.

Playground: kode disimpan di localStorage. Tombol "Bagikan" meng-encode kode ke URL hash (kompresi `lz-string`), **tanpa server**.

---

## 5. Progress & Gamification

### 5.1 Lokal (Fase 1)
Zustand store yang di-persist ke `localStorage` dengan key `cc-progress-v1`:
```ts
type Progress = {
  completedLessons: Record<string, string>;     // lessonId -> ISO date
  exercises: Record<string, { status: "passed" | "failed"; attempts: number; at: string }>;
  lastVisited: { lessonId: string; at: string } | null;
  bookmarks: string[];
  xp: number;
  streak: { current: number; best: number; lastActiveDate: string };  // tanggal Asia/Jakarta
  badges: string[];
};
```

### 5.2 Aturan XP
| Aksi | XP |
|---|---|
| Menyelesaikan materi (scroll ke akhir + klik "Tandai selesai") | +10 |
| Latihan benar pada percobaan pertama | +20 (code challenge +30) |
| Latihan benar setelah beberapa percobaan | +10 |
| Mini project | +50 |
| Daily challenge | +25 |
| Bonus streak 7 hari | +50 |

Level: `level = floor(sqrt(xp / 50)) + 1`. XP tidak bertambah lagi kalau latihan yang sama dikerjakan ulang.

### 5.3 Supabase (Fase 2)
```sql
profiles(id uuid pk references auth.users, username text unique, display_name text,
         avatar_url text, xp int default 0, level int default 1,
         streak_current int, streak_best int, last_active_date date, created_at timestamptz)
lesson_progress(user_id uuid, lesson_id text, completed_at timestamptz, primary key(user_id, lesson_id))
exercise_attempts(id bigserial, user_id uuid, exercise_id text, passed bool, attempts int, updated_at timestamptz,
                  unique(user_id, exercise_id))
user_badges(user_id uuid, badge_id text, earned_at timestamptz, primary key(user_id, badge_id))
bookmarks(user_id uuid, lesson_id text, created_at timestamptz, primary key(user_id, lesson_id))
certificates(id text pk, user_id uuid, track text, score int, issued_at timestamptz)   -- Fase 3
```
- **RLS aktif di semua tabel**: user hanya bisa membaca dan menulis datanya sendiri. `certificates` dan profil publik bisa dibaca semua orang (read-only).
- XP dihitung ulang di server melalui Postgres function dari `lesson_progress` dan `exercise_attempts`, sehingga nilai XP tidak bisa dimanipulasi langsung dari client.
- **Sinkronisasi saat login pertama**: data lokal digabung ke server (union, ambil tanggal paling awal), lalu localStorage menjadi cache.
- Data badge, track, dan latihan tetap berada di repo, bukan di database.

---

## 6. Search
- Pagefind dijalankan setelah `next build` (`postbuild`) untuk mengindeks halaman materi, referensi, dan latihan.
- CommandPalette (Ctrl/⌘ + K) memuat Pagefind secara lazy. Hasil dikelompokkan per tipe lewat `data-pagefind-filter`.
- Saat development, fallback ke pencarian sederhana di judul dan tag.

## 7. SEO & Performa
- Semua halaman materi dan referensi di-generate statis (`generateStaticParams`).
- Metadata per halaman, `sitemap.xml`, `robots.txt`, JSON-LD (`Course`, `LearningResource`, `BreadcrumbList`), OG image dinamis.
- URL berbahasa Indonesia: `/belajar/html/teks-format/heading-paragraf`.
- **Anggaran performa**: JS awal per halaman materi ≤ 120KB gzip. Editor, Pyodide, Sandpack, sql.js, dan confetti memakai `next/dynamic` atau dimuat saat diperlukan.
- Gambar memakai `next/image`, font memakai `next/font` (subset latin, `display: swap`).
- Lighthouse ≥ 90 di semua kategori.

## 8. Testing
- **Unit (Vitest)**: runner (timeout, penangkapan console, perbandingan hasil), logika XP, level, dan streak (termasuk pergantian hari di zona waktu Asia/Jakarta), parser fill-blank.
- **Validasi konten**: skrip `pnpm content:check` memastikan semua frontmatter valid, semua `exercises` yang direferensikan ada, setiap `solution` lulus test-nya sendiri, dan tidak ada link internal yang rusak. Skrip ini dijalankan di CI.
- **E2E (Playwright)**: buka landing → mulai track HTML → jalankan TryIt → kerjakan latihan → progress bertambah di dashboard. Diuji di viewport desktop dan mobile.

## 9. CI/CD
- GitHub Actions (gratis): lint, typecheck, test, content:check, build.
- Vercel preview deployment untuk setiap PR, production dari branch `main`.

## 10. Environment Variables (Fase 2)
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=
```
Tidak ada secret lain. Tidak ada API key berbayar.

## 11. Keamanan
- Kode pengguna **tidak pernah** dijalankan di origin utama. Gunakan iframe sandbox tanpa `allow-same-origin`, atau Worker.
- CSP ketat di header (izinkan worker, wasm-unsafe-eval untuk Pyodide/sql.js, dan origin bundler Sandpack).
- URL share playground hanya berisi kode. Saat dibuka, kode tidak dijalankan otomatis; pengguna harus menekan "Jalankan".
- Supabase: hanya memakai anon key di client, dengan RLS ketat.
