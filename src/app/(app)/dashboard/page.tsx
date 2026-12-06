import type { Metadata } from "next";
import Link from "next/link";
import { ActivityCard } from "@/components/dashboard/ActivityCard";
import { DashboardBanner } from "@/components/dashboard/DashboardBanner";
import { NextLessons } from "@/components/dashboard/NextLessons";
import { WorldMap } from "@/components/dashboard/WorldMap";
import { Panel } from "@/components/ui/Panel";
import { allTracks, lessonSummaries } from "@/lib/content";

export const metadata: Metadata = { title: "Beranda" };

export default function DashboardPage() {
  const lessons = lessonSummaries();
  const tracks = allTracks().map((t) => ({ slug: t.slug, title: t.title }));
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1">Beranda</h1>
      <DashboardBanner lessons={lessons} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Panel
          as="section"
          title={<h2 id="peta">Peta dunia</h2>}
          aria-labelledby="peta"
          meta={
            <Link href="/belajar" className="hover:underline">
              Semua jalur
            </Link>
          }
        >
          <WorldMap tracks={tracks} lessons={lessons} />
        </Panel>
        <div className="flex flex-col gap-6">
          <ActivityCard />
          <Panel as="section" title={<h2 id="berikutnya">Quest berikutnya</h2>} aria-labelledby="berikutnya" tone="sun" bodyClassName="p-2">
            <NextLessons lessons={lessons} />
          </Panel>
        </div>
      </div>
    </div>
  );
}
