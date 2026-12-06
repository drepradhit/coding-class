import { PencilSimple } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Buddy } from "@/components/illustrations/Buddy";
import { TrackBar } from "@/components/progress/LessonProgress";
import { TechIcon } from "@/components/shell/TechIcon";
import { buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { getMessages } from "@/lib/i18n/server";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

type TrackCardProps = { world: number; slug: string; title: string; description: string; lessonIds: string[]; firstHref?: string };

/**
 * World select card: a little diorama (sky in the course color, floating logo, ground) above the
 * details. Hover makes the logo hop and your character pop out of the ground. `data-world` is for the random pick.
 */
export async function TrackCard({ world, slug, title, description, lessonIds, firstHref }: TrackCardProps) {
  const m = await getMessages();
  const meta = trackMeta(slug);
  const open = lessonIds.length > 0;
  return (
    <article
      data-world={open ? slug : undefined}
      className={cn(
        "pixel group relative flex h-full flex-col overflow-hidden bg-surface transition-transform duration-200 data-[picked=true]:-translate-y-2 data-[picked=true]:ring-4 data-[picked=true]:ring-sun-400 motion-safe:hover:-translate-y-1.5",
        world % 2 ? "motion-safe:hover:rotate-[0.6deg]" : "motion-safe:hover:-rotate-[0.6deg]",
        !open && "opacity-80",
      )}
    >
      {/* Diorama */}
      <div aria-hidden="true" className="relative isolate h-32 overflow-hidden border-b-[3px] border-ink" style={{ backgroundColor: open ? `var(--${meta.tone}-50)` : "var(--surface-sunken)" }}>
        <PixelIcon name="cloud" size={44} className="absolute top-3 left-4 -z-10 opacity-90 transition-transform duration-700 motion-safe:group-hover:translate-x-3" />
        <PixelIcon name="cloud" size={28} className="absolute top-8 right-6 -z-10 opacity-70 transition-transform duration-700 motion-safe:group-hover:-translate-x-3" />
        <span className="absolute top-3 right-3 bg-ink px-1.5 font-pixel text-small text-on-dark">{m.learn.world(world)}</span>
        <span className="pixel absolute bottom-7 left-1/2 grid size-16 -translate-x-1/2 place-items-center bg-surface transition-transform duration-300 motion-safe:group-hover:-translate-y-3">
          {meta.icon ? <TechIcon icon={meta.icon} size={34} color={meta.accent} /> : <span className="font-pixel text-h3">&gt;_</span>}
        </span>
        <span className="absolute bottom-5 left-[18%] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
          <Buddy className="h-11" />
        </span>
        <span className="absolute inset-x-0 bottom-0 h-6 border-t-[3px] border-ink bg-dirt shadow-[inset_0_5px_0_var(--teal-400)]" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-h3">
            <Link href={`/belajar/${slug}`} className="after:absolute after:inset-0">
              {title}
            </Link>
          </h3>
          <p className="line-clamp-2 text-small text-secondary">{description}</p>
        </div>
        <div className="mt-auto flex flex-col gap-3">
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
