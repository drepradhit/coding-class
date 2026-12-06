import type { Metadata } from "next";
import { RoadmapCard } from "@/components/roadmap/RoadmapCard";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { ROADMAPS, route, t } from "@/lib/roadmaps";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: m.roadmap.title, description: m.roadmap.lead };
}

export default async function RoadmapsPage() {
  const locale = await getLocale();
  const m = await getMessages();
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-h1">{m.roadmap.title}</h1>
        <p className="max-w-[60ch] text-secondary">{m.roadmap.lead}</p>
      </header>
      <ul className="grid gap-5 md:grid-cols-2">
        {ROADMAPS.map((r, i) => (
          <li key={r.slug} className="grid">
            <RoadmapCard
              index={i}
              slug={r.slug}
              title={t(r.title, locale)}
              tagline={t(r.tagline, locale)}
              tone={r.tone}
              tracks={route(r).map((s) => s.track)}
              forks={r.choice?.branches.length ?? 0}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
