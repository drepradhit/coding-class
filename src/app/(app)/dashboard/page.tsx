import type { Metadata } from "next";
import Link from "next/link";
import { FeedTabs } from "@/components/dashboard/FeedTabs";
import { LessonCard } from "@/components/dashboard/LessonCard";
import { QuickPlaygroundBar } from "@/components/dashboard/QuickPlaygroundBar";
import { ChallengeCards, ExploreTopics, RecommendList } from "@/components/dashboard/RightRail";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { mockFeed, mockProfile, mockRecommendations } from "@/lib/mock";

export const metadata: Metadata = { title: "Beranda" };

function Feed({ lessons }: { lessons: typeof mockFeed }) {
  return lessons.map((l, i) => (
    <Reveal key={l.title} index={i}>
      <LessonCard lesson={l} />
    </Reveal>
  ));
}

export default function DashboardPage() {
  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="flex min-w-0 flex-col gap-4">
        <FeedTabs
          title="Lanjutkan Belajar"
          tabs={[
            { id: "untukmu", label: "Untukmu", content: <Feed lessons={mockFeed} /> },
            { id: "terbaru", label: "Terbaru", content: <Feed lessons={[...mockFeed].reverse()} /> },
            {
              id: "selesai",
              label: "Selesai",
              content: (
                <div className="flex flex-col items-center gap-3 rounded-card bg-surface-muted p-10 text-center">
                  <p className="text-title">Belum ada materi yang selesai</p>
                  <p className="text-small text-secondary">Selesaikan satu materi dan ia akan muncul di sini.</p>
                  <Link href="/belajar" className={buttonClasses("primary", "sm")}>
                    Pilih jalur belajar
                  </Link>
                </div>
              ),
            },
          ]}
        />
        <QuickPlaygroundBar name={mockProfile.name} />
      </div>
      <aside className="grid content-start gap-10 lg:grid-cols-2 xl:grid-cols-1" aria-label="Widget">
        <ChallengeCards />
        <RecommendList items={mockRecommendations} />
        <ExploreTopics />
      </aside>
    </div>
  );
}
