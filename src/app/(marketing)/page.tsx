import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { Footer } from "@/components/marketing/Footer";
import { HeroCode } from "@/components/marketing/HeroCode";
import { LiveDemo } from "@/components/marketing/LiveDemo";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { buttonClasses } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { TrackTile } from "@/components/ui/TrackTile";
import { allTracks, lessonUrl, trackLessons } from "@/lib/content";
import { getExercise } from "@/lib/exercises";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Coding Class: belajar ngoding dari nol, langsung praktik" },
  description: "Platform belajar coding gratis berbahasa Indonesia. Baca materi singkat, coba kodenya langsung di browser, lalu kerjakan latihan dengan pengecekan otomatis.",
};

const FACTS = ["gratis, tanpa daftar", "bahasa Indonesia", "kode jalan di browser"];

export default function LandingPage() {
  const tracks = allTracks().map((t) => ({ ...t, lessons: trackLessons(t.slug) }));
  const first = tracks.find((t) => t.lessons.length)?.lessons[0];
  const firstHref = first ? lessonUrl(first) : "/belajar";
  const demoExercise = getExercise("mulai-ngoding-programming-01");

  return (
    <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
      <MarketingNav />
      <main className="flex flex-col gap-24 pb-16 lg:gap-36">
        <section className="grid items-center gap-12 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
          <div className="flex flex-col gap-7">
            <p className="font-mono text-small text-muted">
              <span className="text-teal-700">$</span> belajar --dari-nol
            </p>
            <h1 className="text-display">
              Belajar ngoding dari nol, <span className="text-teal-700">langsung praktik</span> di browser
            </h1>
            <p className="max-w-[50ch] text-body-lg text-secondary">
              Materi pendek dalam bahasa Indonesia, editor kode di setiap halaman, dan latihan yang langsung dicek. Mulai dari cara kerja web sampai JavaScript.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={firstHref} className={buttonClasses("primary", "lg")}>
                Mulai materi pertama
                <ArrowRight weight="bold" size={18} aria-hidden="true" />
              </Link>
              <Link href="/belajar" className={buttonClasses("secondary", "lg")}>
                Lihat jalur belajar
              </Link>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-small text-secondary">
              {FACTS.map((f) => (
                <li key={f}>
                  <span aria-hidden="true" className="text-teal-700">✓ </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <HeroCode />
        </section>

        <section aria-labelledby="jalur" className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex max-w-[52ch] flex-col gap-2">
              <h2 id="jalur" className="text-h1">
                Jalur belajar yang berurutan
              </h2>
              <p className="text-secondary">Kalau baru pertama kali ngoding, mulai dari atas. Setiap jalur dipecah jadi modul dan materi pendek.</p>
            </div>
            <Link href="/belajar" className={buttonClasses("secondary")}>
              Semua jalur
            </Link>
          </div>
          <Panel file="jalur-belajar/" tone="sky" bodyClassName="p-0">
            <ol className="divide-y divide-border">
              {tracks.map((t, i) => (
                <li key={t.slug}>
                  <Link
                    href={`/belajar/${t.slug}`}
                    className="group grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-x-4 gap-y-1 px-5 py-4 transition-colors duration-150 hover:bg-surface-muted md:grid-cols-[2.5rem_auto_14rem_minmax(0,1fr)_auto]"
                  >
                    <span className="font-mono text-small text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <TrackTile track={t.slug} size={40} />
                    <span className="font-mono text-title font-bold">{t.slug}/</span>
                    <span className="col-span-3 text-small text-secondary md:col-span-1">{t.description}</span>
                    <span className="col-span-3 font-mono text-small text-teal-700 md:col-span-1 md:text-right">
                      {t.lessons.length ? `${t.lessons.length} materi →` : "// sedang ditulis"}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Panel>
        </section>

        <section aria-labelledby="coba" className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <h2 id="coba" className="text-h1">
              Ubah kodenya, hasilnya langsung terlihat
            </h2>
            <p className="text-secondary">
              Editor ini sama dengan yang ada di setiap materi. Ganti nama warungnya atau warna judulnya, lalu tekan Jalankan atau Ctrl + Enter.
            </p>
            <Link href="/playground" className={cn(buttonClasses("secondary"), "w-fit")}>
              Buka Playground
            </Link>
          </div>
          <LiveDemo />
        </section>

        {demoExercise && (
          <section aria-labelledby="latihan" className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="order-2 lg:order-1">
              <ExerciseView exercise={demoExercise} />
            </div>
            <div className="order-1 flex flex-col gap-4 lg:order-2">
              <h2 id="latihan" className="text-h1">
                Latihan langsung dicek
              </h2>
              <p className="text-secondary">
                Pilih jawaban, lalu tekan Cek Jawaban. Kalau salah, kamu dapat petunjuk yang mengarahkan tanpa membocorkan jawabannya. Kalau benar, XP-mu bertambah.
              </p>
              <Link href="/latihan" className={cn(buttonClasses("secondary"), "w-fit")}>
                Lihat semua latihan
              </Link>
            </div>
          </section>
        )}

        <section aria-labelledby="mulai" className="flex flex-col items-start gap-6 rounded-banner bg-teal-700 p-8 text-on-accent md:p-14">
          <p className="font-mono text-small">$ buka materi-pertama.md</p>
          <h2 id="mulai" className="max-w-[22ch] text-display text-[clamp(2rem,4.5vw,3rem)]">
            Materi pertamamu cuma 7 menit
          </h2>
          <p className="max-w-[48ch] text-body-lg">Mulai dari &ldquo;Apa Itu Programming?&rdquo;, jalankan kode pertamamu, dan dapatkan XP pertama hari ini.</p>
          <Link href={firstHref} className={cn(buttonClasses("primary", "lg"), "bg-navy text-on-dark hover:bg-navy-hover")}>
            Buka materi pertama
            <ArrowRight weight="bold" size={18} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
