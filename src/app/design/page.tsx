import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  BookOpenText,
  Code,
  DotsThreeVertical,
  FileHtml,
  Lightning,
  PaintBrush,
  Plus,
} from "@phosphor-icons/react/dist/ssr";
import { Badge } from "@/components/ui/Badge";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";
import { Pill } from "@/components/ui/Pill";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { ShapeTile } from "@/components/ui/ShapeTile";
import { Skeleton } from "@/components/ui/Skeleton";
import { XPBar } from "@/components/ui/XPBar";
import type { Pastel } from "@/lib/tokens";
import { ToastDemo } from "./ToastDemo";

export const metadata: Metadata = { title: "Design System", robots: { index: false } };

const swatches = {
  Dasar: ["surface", "surface-muted", "surface-sunken", "ink", "ink-hover", "border"],
  Teks: ["text-primary", "text-secondary", "text-muted"],
  Pastel: ["pastel-blue", "pastel-cream", "pastel-pink", "pastel-purple", "pastel-mint", "pastel-peach", "pastel-cyan"],
  Aksen: ["accent-pink", "accent-purple", "accent-blue", "accent-yellow", "accent-green", "accent-orange"],
  Status: ["success", "success-bg", "error", "error-bg", "warning", "warning-bg", "info", "info-bg"],
  Track: ["track-mulai", "track-html", "track-css", "track-javascript", "track-typescript", "track-dsa", "track-python", "track-sql", "track-react", "track-node", "track-php", "track-rust", "track-go", "track-git"],
};

const typeScale = [
  ["text-display", "display", "Belajar ngoding, langsung praktik."],
  ["text-h1", "h1", "Heading & Paragraf"],
  ["text-h2", "h2", "Lanjutkan Belajar"],
  ["text-h3", "h3", "Rekomendasi Materi"],
  ["text-title", "title", "Teks & Format"],
  ["text-body-lg", "body-lg", "Setiap halaman web butuh judul dan teks."],
  ["text-body", "body", "Hari ini kamu belajar flexbox dan grid."],
  ["text-small", "small", "Terakhir dibuka 2 jam lalu"],
  ["text-tiny", "tiny", "+20 XP"],
] as const;

const variants: ButtonVariant[] = ["primary", "secondary", "soft", "accent", "ghost"];
const pastels: Pastel[] = ["pastel-blue", "pastel-cream", "pastel-pink", "pastel-purple", "pastel-mint", "pastel-peach", "pastel-cyan"];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-h2">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignPage() {
  return (
    <main className="mx-auto max-w-[1360px] p-0 md:p-10">
      <div className="flex flex-col gap-14 bg-surface px-5 py-8 md:rounded-shell md:p-10 md:shadow-shell">
        <header className="flex flex-col gap-2">
          <h1 className="text-h1">Design System</h1>
          <p className="max-w-[60ch] text-secondary">
            Halaman internal untuk mengecek token dan komponen Coding Class. Semua nilai diambil dari
            docs/DESIGN.md.
          </p>
        </header>

        <Section title="Warna">
          {Object.entries(swatches).map(([group, names]) => (
            <div key={group} className="flex flex-col gap-3">
              <h3 className="text-title">{group}</h3>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
                {names.map((n) => (
                  <li key={n} className="flex flex-col gap-1.5">
                    <span
                      className="h-14 rounded-media border border-border"
                      style={{ backgroundColor: `var(--${n})` }}
                    />
                    <code className="font-mono text-tiny text-secondary">--{n}</code>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Tipografi">
          <ul className="flex flex-col gap-4">
            {typeScale.map(([cls, name, sample]) => (
              <li key={name} className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                <code className="w-20 shrink-0 font-mono text-tiny text-muted">{name}</code>
                <span className={cls}>{sample}</span>
              </li>
            ))}
            <li className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
              <code className="w-20 shrink-0 font-mono text-tiny text-muted">code</code>
              <code className="font-mono text-code">{"const nama = \"Budi\";"}</code>
            </li>
          </ul>
        </Section>

        <Section title="Radius & Bayangan">
          <div className="flex flex-wrap gap-5">
            {(["shell", "card", "media", "input", "pill"] as const).map((r) => (
              <div key={r} className="flex flex-col items-center gap-2">
                <span
                  className="size-24 bg-pastel-purple"
                  style={{ borderRadius: `var(--radius-${r})` }}
                />
                <code className="font-mono text-tiny text-secondary">--radius-{r}</code>
              </div>
            ))}
            {(["shell", "float", "card-hover"] as const).map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <span
                  className="size-24 rounded-card bg-surface"
                  style={{ boxShadow: `var(--shadow-${s})` }}
                />
                <code className="font-mono text-tiny text-secondary">--shadow-{s}</code>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Button">
          {(["sm", "md", "lg"] as const).map((size) => (
            <div key={size} className="flex flex-wrap items-center gap-3">
              {variants.map((v) => (
                <Button key={v} variant={v} size={size}>
                  {v === "accent" ? "Lanjut +20 XP" : v === "primary" ? "Jalankan" : "Mulai"}
                </Button>
              ))}
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-3">
            <Button disabled>Nonaktif</Button>
            <IconButton aria-label="Menu kartu">
              <DotsThreeVertical weight="bold" size={20} aria-hidden="true" />
            </IconButton>
            <IconButton aria-label="Tambah">
              <Plus weight="bold" size={18} aria-hidden="true" />
            </IconButton>
          </div>
        </Section>

        <Section title="Input">
          <div className="flex max-w-md flex-col gap-2">
            <label htmlFor="demo-input" className="text-small text-secondary">
              Cari materi
            </label>
            <Input id="demo-input" placeholder="Tulis kode atau cari materi…" />
          </div>
        </Section>

        <Section title="Badge & Pill">
          <div className="flex flex-wrap items-center gap-3">
            <Badge count={3} />
            <Badge count={12} />
            <Badge count={150} />
            <span className="inline-flex items-center gap-3 rounded-pill bg-ink px-4 py-2 text-on-dark">
              Latihan <Badge count={6} inverted />
            </span>
            <Pill icon={<Lightning weight="fill" aria-hidden="true" />}>Daily Challenge</Pill>
            <Pill tone="ink">Baru</Pill>
            <Pill tone="pink">+20 XP</Pill>
            <Pill tone="muted">HTML</Pill>
          </div>
        </Section>

        <Section title="Card">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pastels.map((p) => (
              <Card key={p} tone={p}>
                <p className="text-title">{p.replace("pastel-", "Pastel ")}</p>
                <p className="text-small text-secondary">Tanpa border, tanpa bayangan saat diam.</p>
              </Card>
            ))}
            <Card tone="pastel-blue" hover>
              <p className="text-title">Hover aku</p>
              <p className="text-small text-secondary">Naik 4px dan bayangan muncul.</p>
            </Card>
          </div>
        </Section>

        <Section title="ShapeTile">
          <div className="flex flex-wrap gap-5">
            <ShapeTile shape="scallop" tone="pastel-blue" label="HTML" icon={<FileHtml weight="fill" aria-hidden="true" />} />
            <ShapeTile shape="circle" tone="accent-pink" label="CSS" icon={<PaintBrush weight="fill" aria-hidden="true" />} />
            <ShapeTile shape="image" imageSrc="/illustrations/tile-javascript.svg" label="JavaScript" />
            <ShapeTile shape="squircle" tone="accent-purple" label="React" icon={<Code weight="fill" aria-hidden="true" />} />
          </div>
        </Section>

        <Section title="Progress">
          <div className="flex flex-wrap items-center gap-6">
            <ProgressRing value={0} label="Progress HTML" color="var(--track-html)" />
            <ProgressRing value={40} label="Progress CSS" color="var(--track-css)" />
            <ProgressRing value={100} label="Progress JavaScript" color="var(--track-javascript)" />
          </div>
          <div className="flex max-w-sm flex-col gap-3">
            <XPBar value={0} max={100} label="XP level 1" />
            <XPBar value={40} max={100} label="XP level 4" />
            <XPBar value={100} max={100} label="XP level 7" />
          </div>
        </Section>

        <Section title="Toast & Skeleton">
          <div className="flex flex-wrap items-start gap-6">
            <ToastDemo />
            <div className="flex w-full max-w-sm flex-col gap-3">
              <Skeleton className="h-10 w-10 rounded-pill" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
        </Section>

        <footer className="flex items-center gap-2 text-small text-muted">
          <BookOpenText weight="fill" aria-hidden="true" />
          Coding Class · design system internal
        </footer>
      </div>
    </main>
  );
}
