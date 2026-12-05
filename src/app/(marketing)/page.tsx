import { ArrowsClockwise, BookOpenText, CheckCircle, Code, Fire, Graph, MapTrifold, ReadCvLogo } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/marketing/Footer";
import { HeroVisual } from "@/components/marketing/HeroVisual";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { TrackMarquee } from "@/components/marketing/TrackMarquee";
import { buttonClasses } from "@/components/ui/Button";
import { InView } from "@/components/ui/InView";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Coding Class: belajar ngoding gratis, langsung praktik" },
  description: "Platform belajar coding gratis berbahasa Indonesia. Baca materi singkat, coba kodenya langsung di browser, lalu kerjakan latihan dengan pengecekan otomatis.",
};

function Bento({ className, tone, title, children, badge }: { className?: string; tone: string; title: string; children: ReactNode; badge?: string }) {
  return (
    <article className={cn("flex flex-col gap-3 rounded-card p-6", className)} style={{ backgroundColor: `var(--${tone})` }}>
      {badge && <Pill tone="white" className="w-fit">{badge}</Pill>}
      <h3 className="text-h3">{title}</h3>
      {children}
    </article>
  );
}

const STEPS = [
  { n: 1, title: "Baca", text: "Materi pendek, satu konsep per halaman, dengan contoh yang dekat dengan keseharianmu.", tone: "pastel-blue", Icon: BookOpenText },
  { n: 2, title: "Coba", text: "Ubah kodenya langsung di halaman materi dan lihat hasilnya saat itu juga.", tone: "pastel-mint", Icon: Code },
  { n: 3, title: "Latihan", text: "Kerjakan kuis dan tantangan kode. Jawabanmu dicek otomatis, salah pun dapat petunjuk.", tone: "pastel-pink", Icon: CheckCircle },
];

export default function LandingPage() {
  return (
    <div className="md:px-5 md:py-10 xl:px-14">
      <div className="relative mx-auto flex max-w-[1360px] flex-col gap-24 bg-surface p-5 md:rounded-shell md:p-8 md:shadow-shell lg:p-12">
        <MarketingNav />

        <main className="flex flex-col gap-28 overflow-x-clip">
          <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="flex flex-col gap-6">
              <h1 className="text-display">
                Belajar ngoding, langsung praktik. <span className="mt-2 inline-block rounded-[0.3em] bg-pastel-pink px-2">Gratis.</span>
              </h1>
              <p className="max-w-[46ch] text-body-lg text-secondary">
                Materi berbahasa Indonesia dari HTML sampai JavaScript, dengan editor kode di setiap halaman. Tanpa daftar, tanpa biaya.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/belajar" className={buttonClasses("primary", "lg")}>
                  Mulai Belajar Gratis
                </Link>
                <Link href="/playground" className={buttonClasses("secondary", "lg")}>
                  Buka Playground
                </Link>
              </div>
            </div>
            <HeroVisual />
          </section>

          <section aria-labelledby="fitur" className="flex flex-col gap-8">
            <InView>
              <h2 id="fitur" className="max-w-[20ch] text-h1">Semua yang kamu butuhkan buat mulai, di satu tempat.</h2>
            </InView>
            <InView className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Bento className="lg:col-span-2 lg:row-span-2" tone="pastel-blue" title="Coba langsung di browser">
                <p className="text-secondary">Setiap contoh kode punya tombol Coba Sendiri. Kodenya jalan di browser kamu, tidak perlu install apa pun.</p>
                <div aria-hidden="true" className="mt-auto grid grid-cols-2 gap-2">
                  <pre className="rounded-media bg-code p-4 font-mono text-[12px] leading-relaxed text-on-dark">{'<button>\n  Pesan\n</button>'}</pre>
                  <div className="grid place-items-center rounded-media bg-surface">
                    <span className="rounded-pill border border-border px-4 py-1.5 text-small">Pesan</span>
                  </div>
                </div>
              </Bento>
              <Bento tone="pastel-mint" title="Latihan dicek otomatis">
                <p className="text-small text-secondary">Kuis, isi bagian kosong, dan tantangan kode dengan test.</p>
              </Bento>
              <Bento tone="pastel-cream" title="XP, level, dan streak">
                <p className="flex items-center gap-1.5 text-small text-secondary">
                  <Fire weight="fill" size={16} color="var(--accent-orange)" aria-hidden="true" /> Jaga semangat belajar tiap hari.
                </p>
              </Bento>
              <Bento tone="pastel-purple" title="Referensi singkat">
                <p className="text-small text-secondary">Tag HTML, properti CSS, dan method JavaScript yang paling sering dipakai.</p>
                <Link href="/referensi" className="mt-auto w-fit rounded-pill text-small font-semibold underline underline-offset-4">
                  Buka referensi
                </Link>
              </Bento>
              <Bento tone="pastel-pink" title="Visualisasi algoritma" badge="Segera hadir">
                <p className="flex items-center gap-1.5 text-small text-secondary">
                  <Graph weight="fill" size={16} aria-hidden="true" /> Sorting dan struktur data yang bisa dijalankan langkah demi langkah.
                </p>
              </Bento>
              <Bento className="md:col-span-2" tone="pastel-peach" title="Roadmap karier" badge="Segera hadir">
                <p className="flex items-center gap-1.5 text-small text-secondary">
                  <MapTrifold weight="fill" size={16} aria-hidden="true" /> Urutan belajar untuk frontend, backend, dan fullstack.
                </p>
              </Bento>
              <Bento className="md:col-span-2" tone="pastel-cyan" title="Gratis dan tanpa daftar">
                <p className="flex items-center gap-1.5 text-small text-secondary">
                  <ReadCvLogo weight="fill" size={16} aria-hidden="true" /> Semua materi bisa dibaca tanpa akun. Progres tersimpan di browser-mu.
                </p>
              </Bento>
            </InView>
          </section>

          <section aria-labelledby="jalur" className="flex flex-col gap-8">
            <InView className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="jalur" className="text-h1">Pilih jalurmu</h2>
              <Link href="/belajar" className={buttonClasses("secondary")}>
                Lihat semua jalur
              </Link>
            </InView>
            <TrackMarquee />
          </section>

          <section aria-labelledby="cara" className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <InView className="flex flex-col gap-3">
              <h2 id="cara" className="text-h1">Cara belajarnya</h2>
              <p className="text-secondary">Satu putaran kecil yang diulang di setiap materi.</p>
              <ArrowsClockwise weight="bold" size={40} aria-hidden="true" className="mt-2 text-muted" />
            </InView>
            <ol className="grid gap-4 sm:grid-cols-3">
              {STEPS.map(({ n, title, text, tone, Icon }, i) => (
                <li key={n} className={cn(i === 1 && "sm:translate-y-8", i === 2 && "sm:translate-y-16")}>
                  <InView delay={i * 0.08} className="h-full">
                    <div className="flex h-full flex-col gap-3 rounded-card p-6" style={{ backgroundColor: `var(--${tone})` }}>
                      <span className="flex items-center justify-between">
                        <span className="grid size-11 place-items-center rounded-pill bg-ink text-title text-on-dark">{n}</span>
                        <Icon weight="fill" size={26} aria-hidden="true" />
                      </span>
                      <h3 className="text-h3">{title}</h3>
                      <p className="text-small text-secondary">{text}</p>
                    </div>
                  </InView>
                </li>
              ))}
            </ol>
          </section>

          <InView>
            <section aria-labelledby="mulai" className="flex flex-col items-start gap-6 rounded-shell bg-ink p-10 text-on-dark md:p-14">
              <h2 id="mulai" className="max-w-[18ch] text-h1">Materi pertamamu cuma 6 menit.</h2>
              <p className="max-w-[48ch] text-on-dark/80">Mulai dari &ldquo;Apa Itu HTML?&rdquo;, tulis kode pertamamu, dan dapatkan XP pertamamu hari ini.</p>
              <Link href="/belajar/html/pengenalan/apa-itu-html" className={cn(buttonClasses("secondary", "lg"), "border-transparent")}>
                Buka materi pertama
              </Link>
            </section>
          </InView>
        </main>

        <Footer />
      </div>
    </div>
  );
}
