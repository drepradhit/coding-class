import type { Metadata } from "next";
import Link from "next/link";
import { ActivityCard } from "@/components/dashboard/ActivityCard";
import { DashboardBanner } from "@/components/dashboard/DashboardBanner";
import { NextLessons } from "@/components/dashboard/NextLessons";
import { TrackList } from "@/components/dashboard/TrackList";
import { allTracks, lessonSummaries } from "@/lib/content";

export const metadata: Metadata = { title: "Beranda" };

function Column({ id, title, action, className, children }: { id: string; title: string; action?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className={`flex min-w-0 flex-col gap-4 ${className ?? ""}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export default function DashboardPage() {
  const lessons = lessonSummaries();
  const tracks = allTracks().map((t) => ({ slug: t.slug, title: t.title }));
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-5">
        <h1 className="text-h1">Beranda</h1>
        <DashboardBanner lessons={lessons} />
      </div>
      <div className="grid gap-10 lg:grid-cols-2 xl:grid-cols-[1.1fr_1fr_1fr]">
        <Column
          id="jalur"
          title="Jalur belajar"
          action={
            <Link href="/belajar" className="rounded-control text-small text-muted underline-offset-4 hover:text-primary hover:underline">
              Lihat semua
            </Link>
          }
        >
          <TrackList tracks={tracks} lessons={lessons} />
        </Column>
        <Column id="aktivitas" title="Aktivitas">
          <ActivityCard />
        </Column>
        <Column id="berikutnya" title="Materi berikutnya" className="lg:col-span-2 xl:col-span-1">
          <NextLessons lessons={lessons} />
        </Column>
      </div>
    </div>
  );
}
