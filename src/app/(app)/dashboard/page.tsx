import type { Metadata } from "next";
import { DashboardFeed, DashboardRecommendations } from "@/components/dashboard/DashboardFeed";
import { QuickPlaygroundBar } from "@/components/dashboard/QuickPlaygroundBar";
import { ChallengeCards, ExploreTopics } from "@/components/dashboard/RightRail";
import { lessonSummaries } from "@/lib/content";

export const metadata: Metadata = { title: "Beranda" };

export default function DashboardPage() {
  const lessons = lessonSummaries();
  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="flex min-w-0 flex-col gap-4">
        <DashboardFeed lessons={lessons} />
        <QuickPlaygroundBar />
      </div>
      <aside className="grid content-start gap-10 lg:grid-cols-2 xl:grid-cols-1" aria-label="Widget">
        <ChallengeCards />
        <DashboardRecommendations lessons={lessons} />
        <ExploreTopics />
      </aside>
    </div>
  );
}
