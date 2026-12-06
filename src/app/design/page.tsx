import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DotsThreeVertical, Plus } from "@phosphor-icons/react/dist/ssr";
import { CoderScene } from "@/components/illustrations/CoderScene";
import { Mascot } from "@/components/illustrations/Mascot";
import { ReaderScene } from "@/components/illustrations/ReaderScene";
import { Badge } from "@/components/ui/Badge";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";
import { Pill } from "@/components/ui/Pill";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Skeleton } from "@/components/ui/Skeleton";
import { TrackTile } from "@/components/ui/TrackTile";
import { XPBar } from "@/components/ui/XPBar";
import { TRACKS } from "@/lib/tracks";
import { ToastDemo } from "./ToastDemo";

export const metadata: Metadata = { title: "Design System", robots: { index: false } };

const SWATCHES = {
  Netral: ["page", "surface", "surface-muted", "surface-sunken", "border", "text-primary", "text-secondary", "text-muted"],
  Teal: ["teal-50", "teal-300", "teal-400", "teal-500", "teal-700"],
  Coral: ["coral-50", "coral-400", "coral-500", "coral-700"],
  Sun: ["sun-50", "sun-400", "sun-700"],
  Sky: ["sky-50", "sky-500", "sky-700"],
};
const TYPE = [
  ["text-display", "display", "Belajar ngoding dari nol"],
  ["text-h1", "h1", "Heading & Paragraf"],
  ["text-h2", "h2", "Jalur belajar"],
  ["text-h3", "h3", "Aktivitas 7 hari terakhir"],
  ["text-title", "title", "Teks & Format"],
  ["text-body-lg", "body-lg", "Setiap halaman web butuh judul dan teks."],
  ["text-body", "body", "Kamu sedang belajar flexbox."],
  ["text-small", "small", "Terakhir dibuka 2 jam yang lalu"],
  ["text-tiny", "tiny", "3/5 materi selesai"],
] as const;
const VARIANTS: ButtonVariant[] = ["primary", "accent", "secondary", "soft", "ghost"];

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
    <main className="mx-auto flex max-w-[1200px] flex-col gap-14 px-5 py-10 lg:px-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-h1">Design System</h1>
        <p className="max-w-[60ch] text-secondary">Halaman internal untuk mengecek token dan komponen v2. Sumber: docs/DESIGN.md.</p>
      </header>

      <Section title="Warna">
        {Object.entries(SWATCHES).map(([group, names]) => (
          <div key={group} className="flex flex-col gap-3">
            <h3 className="text-title">{group}</h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
              {names.map((n) => (
                <li key={n} className="flex flex-col gap-1.5">
                  <span className="h-14 rounded-control border border-border" style={{ backgroundColor: `var(--${n})` }} />
                  <code className="font-mono text-tiny text-secondary">--{n}</code>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Tipografi">
        <ul className="flex flex-col gap-4">
          {TYPE.map(([cls, name, sample]) => (
            <li key={name} className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
              <code className="w-20 shrink-0 font-mono text-tiny text-muted">{name}</code>
              <span className={cls}>{sample}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Kontrol">
        {(["sm", "md", "lg"] as const).map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            {VARIANTS.map((v) => (
              <Button key={v} variant={v} size={size}>
                {v === "primary" ? "Mulai materi" : v === "accent" ? "Kerjakan latihan" : "Buka"}
              </Button>
            ))}
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled>Nonaktif</Button>
          <IconButton aria-label="Menu">
            <DotsThreeVertical weight="bold" size={20} aria-hidden="true" />
          </IconButton>
          <IconButton aria-label="Tambah">
            <Plus weight="bold" size={18} aria-hidden="true" />
          </IconButton>
          <Badge count={3} />
          <Pill tone="teal">Lulus</Pill>
          <Pill tone="coral">HTML</Pill>
          <Pill tone="sun">+20 XP</Pill>
          <Pill tone="sky">Info</Pill>
        </div>
        <div className="flex max-w-md flex-col gap-2">
          <label htmlFor="demo-input" className="text-small font-semibold">
            Nama tampilan
          </label>
          <Input id="demo-input" placeholder="Contoh: Siti" />
        </div>
      </Section>

      <Section title="Kartu & ubin track">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Card hover>
            <p className="text-title">Kartu biasa</p>
            <p className="text-small text-secondary">Border tipis, bayangan saat hover.</p>
          </Card>
          {(["teal", "coral", "sun", "sky"] as const).map((t) => (
            <Card key={t} tone={t}>
              <p className="text-title">Nada {t}</p>
              <p className="text-small text-secondary">Latar -50, teks navy.</p>
            </Card>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {Object.keys(TRACKS).map((slug) => (
            <TrackTile key={slug} track={slug} />
          ))}
        </div>
      </Section>

      <Section title="Ilustrasi">
        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <div className="relative h-64 overflow-hidden rounded-banner bg-teal-400">
            <CoderScene className="absolute right-0 bottom-0 h-[92%] w-auto" />
          </div>
          <div className="flex items-end justify-center rounded-panel bg-coral-50 pt-4">
            <ReaderScene className="h-40 w-auto" />
          </div>
        </div>
        <div className="flex gap-4">
          {(["idle", "think", "happy"] as const).map((m) => (
            <figure key={m} className="flex flex-col items-center gap-2">
              <Mascot mood={m} className="size-24 rounded-card bg-teal-50" />
              <figcaption className="font-mono text-tiny text-muted">{m}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Progres & umpan balik">
        <div className="flex flex-wrap items-center gap-6">
          <ProgressRing value={0} label="Progres 0%" />
          <ProgressRing value={40} label="Progres 40%" color="var(--coral-700)" />
          <ProgressRing value={100} label="Progres 100%" color="var(--sky-700)" />
          <div className="flex w-60 flex-col gap-3">
            <XPBar value={40} max={100} label="XP 40%" />
            <XPBar value={100} max={100} label="XP 100%" />
          </div>
          <ToastDemo />
          <div className="flex w-60 flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-16 w-full" />
          </div>
        </div>
      </Section>
    </main>
  );
}
