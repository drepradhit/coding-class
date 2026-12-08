import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { LockMark } from "@/components/lesson/LockMark";
import { DoneMark } from "@/components/progress/LessonProgress";
import { isLessonGated } from "@/lib/auth/gate";
import { lessonId, lessonUrl, type Lesson } from "@/lib/content";
import { cn } from "@/lib/utils";
import { authConfigured } from "@/lib/auth/auth";
import { getMessages } from "@/lib/i18n/server";

type Module = { slug: string; title: string; lessons: Lesson[] };

function ModuleList({ modules, current, configured }: { modules: Module[]; current: string; configured: boolean }) {
  // Position across the whole course, so gating matches the lesson page.
  const globalIndex = new Map<string, number>();
  modules.flatMap((m) => m.lessons).forEach((l, i) => globalIndex.set(lessonId(l), i));
  return (
    <ul className="flex flex-col gap-2">
      {modules.map((m, mi) => {
        const open = m.lessons.some((l) => l.slug === current);
        return (
          <li key={m.slug}>
            <details open={open || undefined} className="group">
              <summary className="flex h-10 list-none items-center justify-between gap-2 rounded-control px-3 text-small font-bold hover:bg-surface-muted [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="mr-1.5 text-secondary">{String(mi + 1).padStart(2, "0")}</span>
                  {m.title}
                </span>
                <CaretDown weight="bold" size={14} aria-hidden="true" className="transition-transform group-open:rotate-180" />
              </summary>
              <ul className="mt-1 flex flex-col gap-0.5">
                {m.lessons.map((l) => {
                  const active = l.slug === current;
                  const gated = isLessonGated(globalIndex.get(lessonId(l)) ?? 0);
                  return (
                    <li key={l.slug}>
                      <Link
                        href={lessonUrl(l)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-10 items-center justify-between gap-2 rounded-control px-4 py-2 text-small leading-snug",
                          active ? "bg-teal-50 font-semibold text-teal-800" : "text-secondary hover:bg-surface-muted hover:text-primary",
                        )}
                      >
                        <span className="min-w-0 flex-1">{l.title}</span>
                        <LockMark gated={gated} configured={configured} />
                        <DoneMark id={lessonId(l)} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

export async function LessonSidebar({ trackTitle, modules, current }: { trackTitle: string; modules: Module[]; current: string }) {
  const m = await getMessages();
  const configured = authConfigured();
  return (
    <>
      <details className="rounded-card bg-surface-muted p-2 lg:hidden">
        <summary className="flex h-10 cursor-pointer list-none items-center justify-between rounded-control px-3 text-small font-bold [&::-webkit-details-marker]:hidden">
          {m.lesson.list(trackTitle)}
          <CaretDown weight="bold" size={14} aria-hidden="true" />
        </summary>
        <div className="mt-2">
          <ModuleList modules={modules} current={current} configured={configured} />
        </div>
      </details>
      <nav aria-label={m.lesson.list(trackTitle)} className="sticky top-8 hidden max-h-[calc(100dvh-4rem)] self-start overflow-y-auto pr-1 lg:block">
        <p className="mb-3 px-3 text-title">{trackTitle}</p>
        <ModuleList modules={modules} current={current} configured={configured} />
      </nav>
    </>
  );
}
