import type { Metadata } from "next";
import { ActivityCard } from "@/components/dashboard/ActivityCard";
import { HomeHero } from "@/components/dashboard/HomeHero";
import { StatusCard } from "@/components/dashboard/StatusCard";
import { allTracks, lessonSummaries } from "@/lib/content";
import { getLocale, getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).home.title };
}

export default async function DashboardPage() {
  const locale = await getLocale();
  const lessons = lessonSummaries(locale).map(({ id, track, moduleSlug, title, href }) => ({ id, track, moduleSlug, title, href }));
  return (
    <div className="flex flex-col gap-6">
      <HomeHero tracks={allTracks(locale).map((t) => ({ slug: t.slug, title: t.title }))} lessons={lessons} />
      <div className="grid items-start gap-6 md:grid-cols-2">
        <StatusCard totalLessons={lessons.length} />
        <ActivityCard />
      </div>
    </div>
  );
}
