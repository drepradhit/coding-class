import { Check } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { CoderScene } from "@/components/illustrations/CoderScene";
import { ReaderScene } from "@/components/illustrations/ReaderScene";
import { Footer } from "@/components/marketing/Footer";
import { LiveDemo } from "@/components/marketing/LiveDemo";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { buttonClasses } from "@/components/ui/Button";
import { TrackTile } from "@/components/ui/TrackTile";
import { allTracks, lessonUrl, trackLessons } from "@/lib/content";
import { getExercise } from "@/lib/exercises";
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
      <main className="flex flex-col gap-24 pb-16 lg:gap-32">
        <section className="grid items-center gap-10 pt-8 lg:grid-cols-[1fr_1.05fr] lg:pt-12">
          <div className="flex flex-col gap-6">
            <h1 className="text-display">Belajar ngoding dari nol, langsung praktik di browser</h1>
            <p className="max-w-[48ch] text-body-lg text-secondary">
              Materi pendek dalam bahasa Indonesia, editor kode di setiap halaman, dan latihan yang langsung dicek. Mulai dari cara kerja web sampai JavaScript.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={firstHref} className={buttonClasses("primary", "lg")}>
                Mulai materi pertama
              </Link>
              <Link href="/belajar" className={buttonClasses("secondary", "lg")}>
                Lihat jalur belajar
              </Link>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-small text-secondary">
              {FACTS.map((f) => (
                <li key={f} className="flex items-center gap-1.5">
                  <Check weight="bold" size={16} className="text-teal-700" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          {/* The scene stands on the panel's floor: contained, nothing floats outside it. */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-banner bg-teal-400">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[22%] bg-teal-500" />
            <CoderScene className="absolute right-[4%] bottom-0 h-[88%] w-auto" />
          </div>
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
          <ol className="grid gap-3 md:grid-cols-2">
            {tracks.map((t, i) => (
              <li key={t.slug}>
                <Link
                  href={`/belajar/${t.slug}`}
                  className="group flex h-full items-start gap-4 rounded-card border border-border p-5 transition-[box-shadow,border-color] duration-150 hover:border-transparent hover:shadow-sm"
                >
                  <TrackTile track={t.slug} size={52} />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-tiny text-muted tabular-nums">Langkah {i + 1}</span>
                    <span className="text-h3">{t.title}</span>
                    <span className="text-small text-secondary">{t.description}</span>
                    <span className="mt-1 text-small font-semibold text-teal-700">
                      {t.lessons.length ? `${t.lessons.length} materi` : "Materi sedang ditulis"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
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

        <section aria-labelledby="mulai" className="relative grid overflow-hidden rounded-banner bg-coral-500 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col items-start gap-5 p-8 md:p-12">
            <h2 id="mulai" className="max-w-[20ch] text-h1 text-navy">
              Materi pertamamu cuma 7 menit
            </h2>
            <p className="max-w-[44ch] text-navy">Mulai dari &ldquo;Apa Itu Programming?&rdquo;, jalankan kode pertamamu, dan dapatkan XP pertama hari ini.</p>
            <Link href={firstHref} className={cn(buttonClasses("primary", "lg"), "bg-navy hover:bg-navy-hover")}>
              Buka materi pertama
            </Link>
          </div>
          <div className="relative hidden items-end justify-center lg:flex">
            <ReaderScene className="h-[260px] w-auto" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
