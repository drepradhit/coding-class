# M1: Fondasi & Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Proyek Next.js siap pakai dengan semua token DESIGN.md dan komponen dasar, ditampilkan di halaman `/design`.

**Architecture:** Token hidup sebagai CSS variables di `src/styles/globals.css` lalu dipetakan ke Tailwind v4 lewat `@theme inline`, sehingga komponen hanya memakai class utility (tanpa hex). Komponen UI di `src/components/ui/`, satu per file, Server Component kecuali yang butuh motion/state.

**Tech Stack:** Next.js 16 (App Router, Turbopack), TypeScript strict, Tailwind 4.3, motion 12, @phosphor-icons/react, simple-icons, clsx + tailwind-merge, Vitest 4 + Testing Library + jsdom, Playwright 1.5x, pnpm 11.

**Spec:** `docs/DESIGN.md` (§3 token, §4 komponen, §6 animasi, §10 a11y), `docs/TECH_SPEC.md` §1–2, `docs/design-reference.png`.

## Global Constraints

- Tanpa SDK/API AI, tanpa layanan berbayar.
- Semua copy UI bahasa Indonesia, sapaan "kamu". Kode/komentar bahasa Inggris.
- Tidak ada hex di komponen; hanya token dari `globals.css`.
- Animasi hanya `transform`/`opacity`, pakai `motion/react`, hormati `prefers-reduced-motion`.
- Elemen interaktif `<button>`/`<a>` asli, tombol ikon wajib `aria-label`, focus ring `0 0 0 3px #FFFFFF, 0 0 0 5px var(--ink)`.
- `<html lang="id">`. Kontras teks ≥ 4.5:1 (abu paling terang `--text-muted` #71717A).
- Tidak ada emoji di UI. Ikon UI: Phosphor; nav `weight="fill"`.
- shadcn hanya dipakai di M2+ untuk primitif Radix (Popover/Dialog/Tooltip); M1 tidak menjalankan `shadcn init` karena ia menimpa variabel CSS.

## Review Focus

1. `prefers-reduced-motion: reduce` → Toast, Skeleton shimmer, XPBar/ProgressRing fill tidak beranimasi (langsung nilai akhir). Test di Task 4 & 5.
2. ProgressRing/XPBar dengan nilai di luar 0–100 (negatif, >100, NaN) → di-clamp, tidak menggambar ring terbalik. Test di Task 4.
3. `cn("rounded-card", "rounded-pill")` → class terakhir menang; tailwind-merge harus mengenali token custom. Test di Task 2.
4. IconButton tanpa `aria-label` → error TypeScript (prop wajib). Dicek `pnpm typecheck` di Task 3.
5. Halaman `/design` tanpa error/warning console dan bisa dinavigasi keyboard (fokus terlihat). Test e2e di Task 6.

---

### Task 1: Scaffold proyek & tooling

**Files:**
- Create: seluruh scaffold Next.js di root, `vitest.config.ts`, `vitest.setup.ts`, `playwright.config.ts`, `.prettierrc`, `.gitignore`
- Move: `src/app/globals.css` → `src/styles/globals.css`

- [ ] **Step 1:** Scaffold di folder sementara (root sudah berisi `CLAUDE.md` & `docs/`), lalu salin isinya ke root:
  `pnpm create next-app@latest /tmp/cc-scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --yes`
- [ ] **Step 2:** `tsconfig.json` pastikan `"strict": true`. Tambah dependency: `motion @phosphor-icons/react simple-icons clsx tailwind-merge`; dev: `vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @playwright/test prettier prettier-plugin-tailwindcss`.
- [ ] **Step 3:** Scripts `package.json`: `lint`, `typecheck: tsc --noEmit`, `test: vitest run`, `test:e2e: playwright test`, `format: prettier --write .`. Vitest: environment jsdom, include `tests/unit/**/*.test.{ts,tsx}`, alias `@` → `src`. Playwright: `testDir: tests/e2e`, webServer `pnpm dev`, projects Desktop Chrome + Pixel 7.
- [ ] **Step 4:** Verifikasi: `pnpm lint && pnpm typecheck && pnpm build` → semuanya lulus.
- [ ] **Step 5:** Commit `chore: scaffold next.js with tooling`.

### Task 2: Token & font

**Files:**
- Modify: `src/styles/globals.css`, `src/app/layout.tsx`
- Create: `src/lib/utils.ts`, `tests/unit/utils.test.ts`

**Interfaces:**
- Produces: `cn(...inputs: ClassValue[]): string`. Utility Tailwind: `bg-{surface,surface-muted,surface-sunken,ink,ink-hover,pastel-*,accent-*,success,success-bg,error,…}`, `text-{primary,secondary,muted,on-dark}`, `rounded-{shell,card,media,input,pill}`, `shadow-{shell,float,card-hover}`, `font-sans`, `font-mono`, `text-{display,h1,h2,h3,title,body-lg,body,small,tiny,code}`.

- [ ] **Step 1: Test gagal**
```ts
import { cn } from "@/lib/utils";
test("custom radius tokens merge", () => {
  expect(cn("rounded-card", "rounded-pill")).toBe("rounded-pill");
});
test("custom color tokens merge", () => {
  expect(cn("bg-pastel-blue p-4", "bg-ink")).toBe("p-4 bg-ink");
});
```
- [ ] **Step 2:** `pnpm test` → FAIL (module tidak ada).
- [ ] **Step 3:** `cn` = `twMerge(clsx(inputs))`; kalau test kedua gagal, pakai `extendTailwindMerge` dengan grup `font-size` untuk token tipografi.
- [ ] **Step 4:** `globals.css`: salin `:root` DESIGN.md §3.1, §3.4, §3.6 verbatim; warna aksen per track (§3.2) sebagai `--track-<slug>-accent`. `@theme inline` memetakan semuanya. Tipografi §3.3 sebagai `--text-<token>` + `--text-<token>--line-height` + `--text-<token>--font-weight`; `display` dan `h1` mengecil di `<768px` (40 / 28). Judul `letter-spacing: -0.02em`. `body` memakai backdrop gradient 135deg. `@media (prefers-reduced-motion: reduce)` mematikan animasi CSS (`animation: none`).
- [ ] **Step 5:** `layout.tsx`: `Plus_Jakarta_Sans` (400–800) dan `JetBrains_Mono` (400, 600) via `next/font/google`, `subsets: ["latin"]`, `display: "swap"`, variabel `--font-sans`/`--font-mono`; `<html lang="id">`; metadata title "Coding Class".
- [ ] **Step 6:** `pnpm test && pnpm typecheck` → PASS. Commit `feat: add design tokens and fonts`.

### Task 3: Komponen statis

**Files (Create, semua di `src/components/ui/`):** `Button.tsx`, `IconButton.tsx`, `Input.tsx`, `Badge.tsx`, `Pill.tsx`, `Card.tsx`, `ShapeTile.tsx`; test `tests/unit/ShapeTile.test.tsx`.

**Interfaces (Produces):**
- `Button({ variant?: "primary"|"secondary"|"soft"|"accent"|"ghost"; size?: "sm"|"md"|"lg"; asChild?: never } & ButtonHTMLAttributes)`; tinggi sm 32 / md 44 / lg 52. Juga ekspor `buttonClasses(variant, size): string` supaya `<a>`/`next/link` bisa memakai gaya yang sama.
- `IconButton({ "aria-label": string (wajib); children } & ButtonHTMLAttributes)`: lingkaran 40px, putih, border `--border`.
- `Input(InputHTMLAttributes)`: pill tinggi 44, `bg-surface-muted`, fokus `bg-surface` + ring ink 2px.
- `Badge({ count: number; inverted?: boolean })`: lingkaran 22px, `bg-ink` teks putih `tiny`; `inverted` = putih teks hitam; `count > 99` → "99+".
- `Pill({ tone?: "white"|"ink"|"pink"|"muted"; icon?: ReactNode; children })`: label pill kecil.
- `Card({ tone?: PastelKey | "white"; hover?: boolean; as?: "div"|"article"; className; children })`: radius 24, padding 24, tanpa border/shadow; `hover` = translateY -4px + `shadow-card-hover` 200ms (CSS transition). `PastelKey = "blue"|"cream"|"pink"|"purple"|"mint"|"peach"|"cyan"`.
- `ShapeTile({ shape: "scallop"|"circle"|"squircle"|"image"; tone?: PastelKey|AccentKey; label: string; icon?: ReactNode; imageSrc?: string; size?: number /* default 110 */ })`.

- [ ] **Step 1: Test gagal**
```tsx
test("scallop renders svg path with tone fill", () => {
  const { container } = render(<ShapeTile shape="scallop" tone="blue" label="HTML" />);
  expect(container.querySelector("svg path")).not.toBeNull();
  expect(screen.getByText("HTML")).toBeInTheDocument();
});
test("image shape renders img with empty alt", () => {
  render(<ShapeTile shape="image" imageSrc="/x.png" label="JavaScript" />);
  expect(screen.getByRole("img", { hidden: true })).toHaveAttribute("alt", "");
});
```
- [ ] **Step 2:** `pnpm test` → FAIL.
- [ ] **Step 3:** Implementasi. Scallop: SVG `viewBox="0 0 100 100"`, path dihasilkan sekali sebagai konstanta (12 tonjolan, `r` dasar 44, amplitudo 4), `fill` memakai `var(--pastel-*)`. Squircle = `rounded-card`. Label teks di atas bentuk, `small` 600.
- [ ] **Step 4:** `pnpm test && pnpm typecheck` → PASS (IconButton tanpa `aria-label` harus jadi error tipe).
- [ ] **Step 5:** Commit `feat: add static ui components`.

### Task 4: ProgressRing & XPBar

**Files:** Create `src/components/ui/ProgressRing.tsx`, `src/components/ui/XPBar.tsx`, `src/lib/progress-math.ts`, `tests/unit/progress-math.test.ts`.

**Interfaces (Produces):**
- `clampPercent(value: number): number` → 0–100, NaN → 0.
- `ringOffset(percent: number, radius: number): number` → `circumference * (1 - clampPercent(p)/100)`.
- `ProgressRing({ value: number; size?: 48; stroke?: 5; color?: string /* CSS var */; label: string })` — `"use client"`, `role="progressbar"` + `aria-valuenow`.
- `XPBar({ value: number; max: number; label: string })` — tinggi 6, pill, track `surface-sunken`, isi `ink`.

- [ ] **Step 1: Test gagal**
```ts
test("clamps", () => {
  expect(clampPercent(-5)).toBe(0);
  expect(clampPercent(150)).toBe(100);
  expect(clampPercent(NaN)).toBe(0);
});
test("ring offset", () => {
  const c = 2 * Math.PI * 20;
  expect(ringOffset(0, 20)).toBeCloseTo(c);
  expect(ringOffset(100, 20)).toBeCloseTo(0);
  expect(ringOffset(50, 20)).toBeCloseTo(c / 2);
});
```
- [ ] **Step 2:** FAIL → implementasi → PASS.
- [ ] **Step 3:** Animasi: `motion` animasi dari 0 ke nilai saat `whileInView` (`once: true`), 800ms, ease `[0.22,1,0.36,1]`. XPBar memakai `scaleX` (origin kiri), bukan width. `useReducedMotion()` → langsung nilai akhir.
- [ ] **Step 4:** Commit `feat: add progress ring and xp bar`.

### Task 5: Toast & Skeleton

**Files:** Create `src/components/ui/Toast.tsx`, `src/components/ui/Skeleton.tsx`.

**Interfaces (Produces):**
- `ToastProvider({ children })` + `useToast(): { show(message: string, icon?: ReactNode): void }` — `"use client"`, pill hitam teks putih, muncul dari bawah tengah (y 16→0 + fade), hilang setelah 2500ms, region `role="status" aria-live="polite"`. Maksimal 3 toast tampil.
- `Skeleton({ className })` — `bg-surface-sunken`, shimmer CSS keyframe pada `transform` sebuah pseudo-element, mati saat reduced-motion; `aria-hidden`.

- [ ] **Step 1:** Implementasi (tanpa unit test; perilakunya dicek visual & e2e di Task 6).
- [ ] **Step 2:** Commit `feat: add toast and skeleton`.

### Task 6: Halaman `/design`

**Files:** Create `src/app/design/page.tsx`, `src/app/design/ToastDemo.tsx` (client), `tests/e2e/design.spec.ts`. Modify `src/app/page.tsx` (placeholder sederhana bertautan ke `/design`).

- [ ] **Step 1: Test e2e gagal**
```ts
test("design page renders without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errors.push(m.text()); });
  await page.goto("/design");
  await expect(page.getByRole("heading", { level: 1, name: "Design System" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toBeVisible();
  expect(errors).toEqual([]);
});
```
- [ ] **Step 2:** Halaman berisi bagian: Warna (swatch semua token + aksen track, nama token di bawah), Tipografi (semua skala), Radius & Shadow, Button (semua varian × ukuran, state disabled), Input, Badge/Pill, Card (semua pastel, satu dengan hover), ShapeTile (4 bentuk), ProgressRing & XPBar (0, 40, 100), Toast (tombol "Tampilkan toast" → "+20 XP"), Skeleton. Seluruhnya di dalam shell putih radius 32 di atas backdrop, `robots: { index: false }`.
- [ ] **Step 3:** `npx playwright install chromium` (sekali), `pnpm test:e2e` → PASS.
- [ ] **Step 4:** Cek visual `/design` di 1440, 1024, 390 dan bandingkan dengan `design-reference.png`.
- [ ] **Step 5:** Verifikasi akhir: `pnpm lint && pnpm typecheck && pnpm test && pnpm build` → semua lulus. Commit `feat: add internal design page`.

---

## M2–M7

Masing-masing dibuat sebagai plan terpisah di awal sesinya, mengikuti rencana yang sudah disetujui (ringkasan di percakapan 2026-12-06). Keputusan yang sudah dikunci:
- Dokumen dipindah ke `docs/`. Repo git dibuat di M1.
- XP/level/streak/badge dikerjakan di M5 (mengikuti master prompt, walaupun PRD menandainya P1).
- Nav "Sertifikat" tampil dan mengarah ke halaman "Segera hadir".
