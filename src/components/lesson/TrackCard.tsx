import { PencilSimple } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { TrackBar } from "@/components/progress/LessonProgress";
import { buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { TrackTile } from "@/components/ui/TrackTile";
import { getMessages } from "@/lib/i18n/server";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

type Entrance = { at: string; from: string; to: string; pose: BuddyAction; size?: string; logo: string; flip?: boolean };
const ENTRANCES: Entrance[] = [
  { at: "bottom-5 left-[16%]", from: "motion-safe:translate-y-full", to: "group-hover:translate-y-0", pose: "wave", logo: "motion-safe:group-hover:-translate-y-3" },
  { at: "bottom-5 right-[14%]", from: "motion-safe:-translate-y-36 ease-[cubic-bezier(.34,1.56,.64,1)]", to: "group-hover:translate-y-0", pose: "happy", logo: "motion-safe:group-hover:rotate-6" },
  { at: "bottom-5 left-0", from: "motion-safe:-translate-x-full duration-500", to: "group-hover:translate-x-10", pose: "walk", logo: "motion-safe:group-hover:scale-110" },
  { at: "bottom-5 right-0", from: "motion-safe:translate-x-full duration-500", to: "group-hover:-translate-x-10", pose: "walk", flip: true, logo: "motion-safe:group-hover:-rotate-6" },
  { at: "bottom-8 left-[calc(50%-1.2rem)]", from: "", to: "motion-safe:group-hover:translate-x-9 motion-safe:group-hover:rotate-12", pose: "think", logo: "motion-safe:group-hover:-rotate-3" },
  { at: "bottom-[5rem] left-[calc(50%-1rem)] origin-bottom", from: "motion-safe:scale-0", to: "group-hover:scale-100", pose: "victory", size: "h-9", logo: "motion-safe:group-hover:translate-y-3" },
  { at: "top-1 left-6 origin-bottom", from: "motion-safe:scale-0 duration-700", to: "group-hover:scale-100 motion-safe:group-hover:translate-x-3", pose: "ready", size: "h-9", logo: "motion-safe:group-hover:-translate-y-3" },
  { at: "bottom-5 right-[12%]", from: "", to: "motion-safe:group-hover:animate-[buddy-hop_0.7s_ease-out_infinite]", pose: "carry", logo: "motion-safe:group-hover:scale-110" },
];

type TrackCardProps = { world: number; slug: string; title: string; description: string; lessonIds: string[]; firstHref?: string };

export async function TrackCard({ world, slug, title, description, lessonIds, firstHref }: TrackCardProps) {
  const m = await getMessages();
  const meta = trackMeta(slug);
  const open = lessonIds.length > 0;
  const enter = ENTRANCES[(world - 1) % ENTRANCES.length]!;
  return (
    <article
      data-world={open ? slug : undefined}
      className={cn(
        "pixel group relative flex h-full flex-col overflow-hidden max-sm:flex-row bg-surface transition-transform duration-200 data-[picked=true]:-translate-y-2 data-[picked=true]:ring-4 data-[picked=true]:ring-sun-400 motion-safe:hover:-translate-y-1.5",
        world % 2 ? "motion-safe:hover:rotate-[0.6deg]" : "motion-safe:hover:-rotate-[0.6deg]",
        !open && "opacity-80",
      )}
    >
      <div aria-hidden="true" className="relative isolate shrink-0 overflow-hidden border-ink max-sm:w-22 max-sm:border-r-[3px] sm:h-32 sm:border-b-[3px]" style={{ backgroundColor: open ? `var(--${meta.tone}-50)` : "var(--surface-sunken)" }}>
        <PixelIcon name="cloud" size={44} className="absolute top-3 left-4 -z-10 opacity-90 transition-transform duration-700 motion-safe:group-hover:translate-x-3" />
        <PixelIcon name="cloud" size={28} className="absolute top-8 right-6 -z-10 opacity-70 transition-transform duration-700 motion-safe:group-hover:-translate-x-3" />
        <span className="absolute top-3 right-3 bg-ink px-1.5 font-pixel max-sm:inset-x-0 max-sm:top-0 max-sm:text-center text-small text-on-dark">{m.learn.world(world)}</span>
        <span className={cn("absolute flex opacity-0 transition-[translate,scale,rotate,opacity] duration-300 group-hover:opacity-100", enter.at, enter.from, enter.to)}>
          <Buddy action={enter.pose} className={cn(enter.size ?? "h-11", enter.flip && "-scale-x-100")} />
        </span>
        <TrackTile track={slug} size={64} className={cn("absolute bottom-5 left-1/2 origin-bottom -translate-x-1/2 transition-transform duration-300 max-sm:bottom-[34%] sm:bottom-7", enter.logo)} />

        <span className="absolute inset-x-0 bottom-0 h-4 border-t-[3px] border-ink bg-dirt shadow-[inset_0_5px_0_var(--teal-400)] sm:h-6" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 max-sm:gap-2 max-sm:p-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-h3">
            <Link href={`/belajar/${slug}`} className="after:absolute after:inset-0">
              {title}
            </Link>
          </h3>
          <p className="line-clamp-2 text-small text-secondary">{description}</p>
        </div>
        <div className="mt-auto flex flex-col gap-3 max-sm:gap-2">
          {open ? (
            <>
              <TrackBar lessonIds={lessonIds} title={title} />
              <div className="flex items-center justify-between gap-3">
                <span className="font-pixel text-body-lg">{m.learn.levels(lessonIds.length)}</span>
                {firstHref && (
                  <Link href={firstHref} className={cn(buttonClasses("primary", "sm"), "relative z-10")}>
                    <span aria-hidden="true">▶</span> {m.learn.start}
                  </Link>
                )}
              </div>
            </>
          ) : (
            <span className="flex items-center gap-1.5 font-pixel text-body-lg text-secondary">
              <PencilSimple weight="fill" size={16} aria-hidden="true" /> {m.learn.building}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
