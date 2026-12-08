# CLAUDE.md — Coding Class

Platform belajar coding gratis berbahasa Indonesia, konsepnya seperti W3Schools (materi + "Coba Sendiri" + latihan) dengan desain modern soft pastel.

## Baca dulu sebelum bekerja
- `docs/PRD.md`: fitur, prioritas (P0/P1/P2), fase rilis
- `docs/DESIGN.md` + **`docs/design-reference.png`**: design system. UI WAJIB mengikuti ini.
- `docs/TECH_SPEC.md`: stack, struktur folder, data model, code runner
- `docs/CURRICULUM.md`: daftar track, modul, dan materi
- `docs/CONTENT_GUIDE.md`: aturan menulis materi dan latihan

## Aturan keras
1. **Tanpa AI.** Jangan menambah SDK atau API AI apa pun.
2. **Gratis.** Jangan memakai layanan atau API berbayar. Hanya free tier: Vercel Hobby dan Supabase free.
3. **Kode pengguna dijalankan di browser saja**: iframe sandbox (tanpa `allow-same-origin`), Web Worker dengan timeout, atau WebAssembly. Tidak ada code runner di server.
4. **Ikuti `DESIGN.md`**: token warna, radius, tipografi, dan animasi. Jangan mengarang gaya baru. Kalau ragu, lihat `design-reference.png`.
5. **Semua copy UI dalam bahasa Indonesia** dengan sapaan "kamu". Kode, nama variabel, dan komentar kode dalam bahasa Inggris.
6. Jangan menambah dependency baru tanpa alasan jelas. Utamakan yang sudah ada di `TECH_SPEC.md`.
7. Jangan menyalin teks dari W3Schools, MDN, atau situs lain. Tulis ulang dengan kata-kata sendiri.

## Stack
Next.js (App Router) · TypeScript strict · Tailwind CSS v4 · shadcn/ui · motion · Velite (MDX) · Shiki · CodeMirror 6 · Zustand · Zod · Pagefind · Vitest · Playwright · pnpm

**Login (opsional):** Better Auth + `pg` → Supabase Postgres. Tanpa env, app jalan guest-only. Lihat `docs/AUTH_SETUP.md`. Materi 1–3 tiap course gratis; materi 4+ butuh login (`src/lib/auth/gate.ts`). Progres hanya tersimpan saat login (`src/components/progress/ProgressSync.tsx` + `/api/progress`).

## Perintah
```bash
pnpm dev             # development
pnpm build           # build + pagefind index
pnpm lint            # eslint
pnpm typecheck       # tsc --noEmit
pnpm test            # vitest
pnpm test:e2e        # playwright
pnpm content:check   # validasi frontmatter, latihan, link
```

## Konvensi kode
- Komponen: PascalCase, satu komponen per file, di `src/components/<domain>/`.
- Server Component secara default. `"use client"` hanya kalau butuh state, event, atau browser API.
- Styling memakai Tailwind dengan token dari CSS variables di `globals.css`. Jangan hardcode hex di komponen.
- Animasi: `motion/react`. Hormati `prefers-reduced-motion`. Animasi hanya pada transform dan opacity.
- Library berat (CodeMirror, Pyodide, Sandpack, sql.js, confetti) wajib di-lazy-load.
- Aksesibilitas: elemen interaktif harus `<button>` atau `<a>` asli, tombol ikon wajib punya `aria-label`, kontras ≥ 4.5:1.

## Definition of Done (setiap fitur)
- [ ] Sesuai `DESIGN.md` di desktop dan mobile (cek 1440px, 1024px, 390px)
- [ ] `pnpm lint && pnpm typecheck && pnpm test` lulus
- [ ] Tidak ada error atau warning di console browser
- [ ] Bisa dipakai dengan keyboard
- [ ] Konten baru lulus `pnpm content:check`

## Cara kerja
- Kerjakan per milestone. Di akhir setiap milestone, ringkas apa yang selesai dan apa yang belum, lalu tunggu review sebelum lanjut.
- Commit kecil dan sering, pesan commit dalam bahasa Inggris (conventional commits).
- Kalau ada keputusan besar yang tidak tercakup di docs, tanyakan dulu.
