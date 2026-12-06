import type { Metadata } from "next";
import { ActivityCard } from "@/components/dashboard/ActivityCard";
import { HomeHero } from "@/components/dashboard/HomeHero";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { allTracks, lessonSummaries } from "@/lib/content";

export const metadata: Metadata = { title: "Beranda" };

export default function DashboardPage() {
  const lessons = lessonSummaries().map(({ id, track, module, title, href }) => ({ id, track, module, title, href }));
  return (
    <div className="flex flex-col gap-6">
      <HomeHero tracks={allTracks().map((t) => t.slug)} lessons={lessons} />
      <div className="grid items-start gap-6 md:grid-cols-2">
        <StatusCard totalLessons={lessons.length} />
        <ActivityCard />
      </div>
    </div>
  );
}
