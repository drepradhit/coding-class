import type { Metadata } from "next";
import Link from "next/link";
import { ActivityCard } from "@/components/dashboard/ActivityCard";
import { DashboardBanner } from "@/components/dashboard/DashboardBanner";
import { NextLessons } from "@/components/dashboard/NextLessons";
import { TrackList } from "@/components/dashboard/TrackList";
import { Panel } from "@/components/ui/Panel";
import { allTracks, lessonSummaries } from "@/lib/content";
import type { Tone } from "@/lib/tokens";

export const metadata: Metadata = { title: "Beranda" };

function Column({ id, title, file, tone, action, className, children }: { id: string; title: string; file: string; tone?: Tone; action?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className={`flex min-w-0 flex-col gap-3 ${className ?? ""}`}>
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      <Panel file={file} tone={tone} meta={action} className="flex-1" bodyClassName="p-2">
        {children}
      </Panel>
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
      <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-[1fr_1fr_1.1fr]">
        <Column
          id="jalur"
          title="Jalur belajar"
          file="jalur/"
          tone="sky"
          action={
            <Link href="/belajar" className="rounded-control text-secondary underline-offset-4 hover:text-primary hover:underline">
              lihat semua
            </Link>
          }
        >
          <TrackList tracks={tracks} lessons={lessons} />
        </Column>
        <section aria-labelledby="aktivitas" className="flex min-w-0 flex-col gap-3">
          <h2 id="aktivitas" className="text-h2">
            Aktivitas
          </h2>
          <ActivityCard />
        </section>
        <Column id="berikutnya" title="Materi berikutnya" file="antrean.txt" tone="coral" className="lg:col-span-2 xl:col-span-1">
          <NextLessons lessons={lessons} />
        </Column>
      </div>
    </div>
  );
}
