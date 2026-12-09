import type { Metadata } from "next";
import { ActivityCard } from "@/components/dashboard/ActivityCard";
import { DailyQuestCard } from "@/components/dashboard/DailyQuestCard";
import { GuestNotice } from "@/components/dashboard/GuestNotice";
import { HomeHero } from "@/components/dashboard/HomeHero";
import { JourneyCard } from "@/components/dashboard/JourneyCard";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { authConfigured } from "@/lib/auth/auth";
import { allTracks, lessonSummaries } from "@/lib/content";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { TRACKS } from "@/lib/tracks";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).home.title };
}

export default async function DashboardPage() {
  const locale = await getLocale();
  const lessons = lessonSummaries(locale).map(({ id, track, moduleSlug, title, href }) => ({ id, track, moduleSlug, title, href }));
  const lessonsByTrack: Record<string, string[]> = {};
  for (const l of lessons) (lessonsByTrack[l.track] ??= []).push(l.id);
  return (
    <div className="flex flex-col gap-6">
      <HomeHero tracks={allTracks(locale).map((t) => ({ slug: t.slug, title: t.title, world: Object.keys(TRACKS).indexOf(t.slug) + 1 }))} lessons={lessons} />
      <GuestNotice configured={authConfigured()} />
      <div className="grid items-start gap-6 md:grid-cols-2">
        <StatusCard totalLessons={lessons.length} />
        <JourneyCard lessonsByTrack={lessonsByTrack} />
        <DailyQuestCard />
        <ActivityCard />
      </div>
    </div>
  );
}
