import { LockSimple } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { Sprite } from "@/components/illustrations/Sprite";
import { Footer } from "@/components/marketing/Footer";
import { LiveDemo } from "@/components/marketing/LiveDemo";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { TrackTile } from "@/components/ui/TrackTile";
import { allTracks, lessonUrl, trackLessons } from "@/lib/content";
import { getExercise } from "@/lib/exercises";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Coding Class: belajar ngoding dari nol, langsung praktik" },
  description: "Platform belajar coding gratis berbahasa Indonesia. Baca materi singkat, coba kodenya langsung di browser, lalu kerjakan latihan dengan pengecekan otomatis.",
};

const FACTS = ["Gratis, tanpa daftar", "Bahasa Indonesia", "Kode jalan di browser"];

export default function LandingPage() {
  const tracks = allTracks().map((t) => ({ ...t, lessons: trackLessons(t.slug) }));
  const first = tracks.find((t) => t.lessons.length)?.lessons[0];
  const firstHref = first ? lessonUrl(first) : "/belajar";
  const demoExercise = getExercise("mulai-ngoding-programming-01");

  return (
    <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
      <MarketingNav />
      <main className="flex flex-col gap-24 pb-16 lg:gap-36">
        {/* Hero: a small sky world. Clouds and coins are static decoration; the buddy speaks real code. */}
        <section className="pixel relative mt-2 overflow-hidden bg-page">
          <PixelIcon name="cloud" size={96} className="absolute top-8 left-[46%] hidden md:block" />
          <PixelIcon name="cloud" size={64} className="absolute top-24 right-8" />
          <PixelIcon name="cloud" size={48} className="absolute bottom-28 left-6 opacity-80" />
          <div className="relative grid items-end gap-10 px-6 pt-12 pb-0 md:px-12 lg:grid-cols-[1.25fr_1fr] lg:pt-16">
            <div className="flex flex-col gap-6 pb-14">
              <p className="pixel w-fit bg-sun-400 px-3 py-1 font-pixel text-small font-bold text-ink">Dunia 1 · Level 1</p>
              <h1 className="text-display">Belajar ngoding dari nol, level demi level</h1>
              <p className="max-w-[48ch] text-body-lg text-secondary">
                Materi pendek dalam bahasa Indonesia, editor kode di setiap halaman, dan latihan yang langsung dicek. Selesaikan quest, kumpulkan XP, jaga streak-mu.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href={firstHref} className={buttonClasses("primary", "lg")}>
                  <span aria-hidden="true">▶</span> Mulai level 1
                </Link>
                <Link href="/belajar" className={buttonClasses("secondary", "lg")}>
                  Lihat peta dunia
                </Link>
              </div>
              <ul className="flex flex-wrap gap-3">
                {FACTS.map((f) => (
                  <li key={f} className="bg-surface/70 px-2.5 py-1 font-pixel text-small text-ink">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden="true" className="relative flex items-end justify-center gap-4">
              <div className="mb-56 flex gap-2">
                <PixelIcon name="coin" size={22} />
                <PixelIcon name="coin" size={22} />
                <PixelIcon name="coin" size={22} />
              </div>
              <div className="relative flex flex-col items-center">
                <p className="pixel relative mb-4 bg-surface px-4 py-3 font-mono text-small whitespace-nowrap text-ink after:absolute after:-bottom-[9px] after:left-1/2 after:size-3 after:-translate-x-1/2 after:bg-ink">
                  console.log(<span className="text-teal-700">&quot;Halo!&quot;</span>)
                </p>
                <Sprite mood="happy" className="h-48 w-auto md:h-56" />
              </div>
            </div>
          </div>
          {/* Ground the scene stands on. */}
          <div aria-hidden="true" className="relative h-12 border-t-[3px] border-ink bg-dirt shadow-[inset_0_12px_0_var(--teal-400)]" />
        </section>

        <section aria-labelledby="jalur" className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex max-w-[52ch] flex-col gap-2">
              <h2 id="jalur" className="text-h1">
                Pilih duniamu
              </h2>
              <p className="text-secondary">Kalau baru pertama kali ngoding, mulai dari Dunia 1. Tiap dunia berisi level-level pendek yang berurutan.</p>
            </div>
            <Link href="/belajar" className={buttonClasses("secondary")}>
              Semua jalur
            </Link>
          </div>
          <ol className="grid gap-6 md:grid-cols-2">
            {tracks.map((t, i) => (
              <li key={t.slug} className="grid">
                <Card tone={trackMeta(t.slug).tone} hover className="flex items-start gap-4">
                  <TrackTile track={t.slug} size={52} className="pixel" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-pixel text-small font-bold text-secondary">Dunia {i + 1}</span>
                    <Link href={`/belajar/${t.slug}`} className="text-h3 font-pixel font-bold after:absolute after:inset-0">
                      {t.title}
                    </Link>
                    <span className="text-small text-secondary">{t.description}</span>
                    <span className="mt-2 flex items-center gap-1.5 font-pixel text-body font-bold">
                      {t.lessons.length ? (
                        `${t.lessons.length} level ▶`
                      ) : (
                        <>
                          <LockSimple weight="fill" size={16} aria-hidden="true" /> Segera dibuka
                        </>
                      )}
                    </span>
                  </span>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="coba" className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <h2 id="coba" className="text-h1">
              Arena coding: ubah kodenya, hasilnya langsung muncul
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
                Quest langsung dicek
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

        <section aria-labelledby="mulai" className="pixel relative overflow-hidden bg-teal-400">
          <div className="grid items-end gap-6 px-8 pt-10 md:grid-cols-[1fr_auto] md:px-14 md:pt-14">
            <div className="flex flex-col items-start gap-5 pb-12">
              <h2 id="mulai" className="max-w-[18ch] text-display text-[clamp(2.25rem,5vw,3.5rem)] text-ink">
                Siap main? Level 1 cuma 7 menit
              </h2>
              <p className="max-w-[48ch] text-body-lg text-ink">Mulai dari &ldquo;Apa Itu Programming?&rdquo;, jalankan kode pertamamu, dan kumpulkan XP pertama hari ini.</p>
              <Link href={firstHref} className={buttonClasses("secondary", "lg")}>
                <span aria-hidden="true">▶</span> Mulai sekarang
              </Link>
            </div>
            <Sprite mood="idle" className="hidden h-44 w-auto md:block" />
          </div>
          <div aria-hidden="true" className="h-10 border-t-[3px] border-ink bg-dirt" />
        </section>
      </main>
      <Footer />
    </div>
  );
}
