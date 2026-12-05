"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { LessonSummary } from "@/lib/content";
import { useProgress } from "@/lib/progress/store";
import { forYou, recommendations } from "@/lib/recommend";
import { timeAgo } from "@/lib/time";
import { FeedTabs } from "./FeedTabs";
import { LessonCard } from "./LessonCard";
import { RecommendList } from "./RightRail";

function useFeedData(lessons: LessonSummary[]) {
  const completed = useProgress((s) => s.completedLessons);
  const last = useProgress((s) => s.lastVisited);
  const feed = forYou(lessons, completed, last?.lessonId ?? null);
  const percent = (track: string) => {
    const ids = lessons.filter((l) => l.track === track);
    return Math.round((ids.filter((l) => completed[l.id]).length / ids.length) * 100);
  };
  const metaFor = (l: LessonSummary) =>
    completed[l.id]
      ? `Selesai ${timeAgo(completed[l.id]!)}`
      : last?.lessonId === l.id
        ? `Terakhir dibuka ${timeAgo(last.at)}`
        : `${l.duration} menit baca`;
  return { completed, feed, percent, metaFor };
}

function Cards({ items, lessons }: { items: LessonSummary[]; lessons: LessonSummary[] }) {
  const { percent, metaFor } = useFeedData(lessons);
  return items.map((l, i) => (
    <Reveal key={l.id} index={i}>
      <LessonCard lesson={l} meta={metaFor(l)} trackPercent={percent(l.track)} />
    </Reveal>
  ));
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-card bg-surface-muted p-10 text-center">
      <p className="text-title">{title}</p>
      <p className="text-small text-secondary">{text}</p>
      <Link href="/belajar" className={buttonClasses("primary", "sm")}>
        Pilih jalur belajar
      </Link>
    </div>
  );
}

export function DashboardFeed({ lessons }: { lessons: LessonSummary[] }) {
  const { completed, feed } = useFeedData(lessons);
  const latest = [...lessons].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 3);
  const done = lessons.filter((l) => completed[l.id]).sort((a, b) => completed[b.id]!.localeCompare(completed[a.id]!));
  return (
    <FeedTabs
      title="Lanjutkan Belajar"
      tabs={[
        {
          id: "untukmu",
          label: "Untukmu",
          content: feed.length ? <Cards items={feed} lessons={lessons} /> : <Empty title="Semua materi sudah selesai" text="Keren! Materi baru akan muncul di sini begitu terbit." />,
        },
        { id: "terbaru", label: "Terbaru", content: <Cards items={latest} lessons={lessons} /> },
        {
          id: "selesai",
          label: "Selesai",
          content: done.length ? (
            <Cards items={done} lessons={lessons} />
          ) : (
            <Empty title="Belum ada materi yang selesai" text="Tandai satu materi selesai dan ia akan muncul di sini." />
          ),
        },
      ]}
    />
  );
}

export function DashboardRecommendations({ lessons }: { lessons: LessonSummary[] }) {
  const { completed, feed } = useFeedData(lessons);
  const items = recommendations(lessons, completed, feed);
  return <RecommendList items={items.map((l) => ({ track: l.track, title: l.title, href: l.href }))} />;
}
