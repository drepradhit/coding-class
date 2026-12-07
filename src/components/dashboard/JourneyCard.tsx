"use client";

import Link from "next/link";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { buttonClasses } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { getRoadmap, route, t } from "@/lib/roadmaps";
import { trackMeta } from "@/lib/tracks";

/** Dashboard stat: which roadmap you started, how far along, and the course you're on now. */
export function JourneyCard({ lessonsByTrack }: { lessonsByTrack: Record<string, string[]> }) {
  const m = useMessages();
  const j = m.journey;
  const locale = useLocale();
  const hydrated = useHydrated();
  const roadmaps = useProgress((s) => s.roadmaps);
  const completed = useProgress((s) => s.completedLessons);
  const lastVisited = useProgress((s) => s.lastVisited);

  const started = Object.keys(roadmaps);

  // Before hydration the store is empty, so hold a stable shell to avoid flashing the empty state.
  if (!hydrated) {
    return (
      <Panel as="section" title={<h2>{j.title}</h2>} tone="sun" bodyClassName="flex flex-col gap-3">
        <div className="h-5 w-40 bg-surface-muted" />
        <div className="pixel h-4 bg-surface-sunken" />
        <div className="h-14 bg-surface-muted" />
      </Panel>
    );
  }

  if (started.length === 0) {
    return (
      <Panel as="section" title={<h2>{j.title}</h2>} tone="sun" bodyClassName="flex flex-col items-start gap-3">
        <p className="font-pixel text-h3">{j.emptyTitle}</p>
        <p className="text-secondary">{j.empty}</p>
        <Link href="/roadmap" className={buttonClasses("primary")}>
          <PixelIcon name="star" size={16} />
          {j.choose}
        </Link>
      </Panel>
    );
  }

  // Prefer the roadmap that holds the course you last opened; otherwise the first one you started.
  const lastTrack = lastVisited?.lessonId.split("/")[0];
  const stopsOf = (slug: string) => {
    const r = getRoadmap(slug);
    return r ? route(r, roadmaps[slug]).map((s) => s.track) : [];
  };
  const slug = started.find((sl) => lastTrack && stopsOf(sl).includes(lastTrack)) ?? started[0]!;
  const roadmap = getRoadmap(slug)!;

  const stops = route(roadmap, roadmaps[slug]).map((s) => {
    const ids = lessonsByTrack[s.track] ?? [];
    return { track: s.track, title: trackMeta(s.track, locale).title, total: ids.length, done: ids.filter((id) => completed[id]).length };
  });
  const total = stops.reduce((a, s) => a + s.total, 0);
  const done = stops.reduce((a, s) => a + s.done, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const isDone = (s: (typeof stops)[number]) => s.total > 0 && s.done === s.total;
  const coursesDone = stops.filter(isDone).length;
  // The course you were actually last in (if still unfinished), otherwise the next one to tackle.
  const current = stops.find((s) => s.track === lastTrack && !isDone(s)) ?? stops.find((s) => !isDone(s));
  const currentPct = current && current.total ? Math.round((current.done / current.total) * 100) : 0;

  return (
    <Panel
      as="section"
      title={<h2 id="journey">{j.title}</h2>}
      meta={
        <Link href="/roadmap" className="font-pixel text-body-lg underline-offset-4 hover:underline">
          {j.browse}
        </Link>
      }
      aria-labelledby="journey"
      tone={roadmap.tone}
      bodyClassName="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="min-w-0 truncate font-pixel text-h3">{t(roadmap.title, locale)}</p>
          <span className="font-pixel text-h3 tabular-nums">{pct}%</span>
        </div>
        <div className="pixel h-4 bg-surface-sunken" role="img" aria-label={`${pct}%`}>
          <span className="block h-full bg-teal-400 shadow-[inset_0_-4px_0_rgb(31_32_64/0.2)]" style={{ width: `${pct}%` }} />
        </div>
        <p className="font-pixel text-small text-secondary">{j.coursesDone(coursesDone, stops.length)}</p>
      </div>

      {current ? (
        <div className="flex items-center gap-3 bg-surface-muted px-3 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-small text-secondary">{j.now}</p>
            <p className="truncate font-pixel text-body-lg">{current.title}</p>
            <div className="mt-1 pixel h-2.5 bg-surface-sunken" role="img" aria-label={`${currentPct}%`}>
              <span className="block h-full bg-sun-400" style={{ width: `${currentPct}%` }} />
            </div>
          </div>
          <Link href={`/belajar/${current.track}`} className={buttonClasses("primary", "sm")}>
            {j.continue}
          </Link>
        </div>
      ) : (
        <p className="font-pixel text-body-lg text-teal-700">{j.finished}</p>
      )}
    </Panel>
  );
}
