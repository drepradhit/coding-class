"use client";

import Link from "next/link";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { buttonClasses } from "@/components/ui/Button";
import { TrackTile } from "@/components/ui/TrackTile";
import type { Category, TrackSlug } from "@/lib/tracks";
import { cn } from "@/lib/utils";
import { CourseScene, moveClass, moveStyle, SCENES } from "./CourseScene";

export type CourseOption = { slug: TrackSlug; title: string; description: string; category: Category; levels: number; exercises: number; firstHref: string };

export function CourseSelect({ groups }: { groups: { category: Category; courses: CourseOption[] }[] }) {
  const m = useMessages();
  const t = m.landing;
  const all = groups.flatMap((g) => g.courses);
  const [slug, setSlug] = useState(all[0]!.slug);
  const course = all.find((c) => c.slug === slug)!;
  const scene = SCENES[slug];
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);

  return (
    <div className="pixel bg-surface-muted">
      <div className="z-10 grid overflow-hidden border-b-[3px] border-ink lg:grid-cols-2 max-lg:[@media(min-height:640px)]:sticky max-lg:[@media(min-height:640px)]:top-0" style={{ backgroundColor: scene.soil }}>
        <div ref={stage} aria-hidden="true" className="relative col-start-1 row-start-1 h-32 overflow-hidden sm:h-52 lg:col-end-3 lg:h-88">
          <CourseScene key={slug} track={slug} still={!visible} />
          <div className="absolute inset-x-0 bottom-0 h-4.5 border-t-[3px] border-ink sm:h-7 lg:h-12" style={{ backgroundColor: scene.soil, boxShadow: `inset 0 6px 0 ${scene.grass}` }} />
        </div>

        <div aria-hidden="true" className="relative col-start-1 row-start-1 mb-4.5 flex items-end justify-center gap-5 self-end sm:mb-7 lg:col-start-2 lg:mb-12 lg:gap-8">
          <span key={`b-${slug}`} className={cn("origin-bottom", scene.body && moveClass(scene.body.k))} style={scene.body && moveStyle(scene.body)}>
            <Buddy action={scene.pose} className="h-18 sm:h-24 lg:h-36" />
          </span>
          <div className="flex flex-col items-center">
            <span key={slug} className={cn("origin-bottom max-sm:-mt-20 max-sm:scale-45 sm:max-lg:-mt-14 sm:max-lg:scale-60", moveClass("enter"))} style={moveStyle(scene.logo)}>
              <TrackTile track={slug} size={136} />
            </span>
            <span className="mt-[3px] block h-3 w-24 border-[3px] border-b-0 border-ink bg-sun-400 sm:h-5 sm:w-28 lg:h-8 lg:w-44" />
            <span className="block h-3 w-32 border-[3px] border-b-0 border-ink bg-sun-400 sm:h-4 sm:w-36 lg:h-7 lg:w-56" />
          </div>
        </div>

        <div className="pixel relative z-10 m-3 flex flex-col gap-1.5 bg-surface p-3 sm:m-6 sm:gap-3 sm:p-6 lg:col-start-1 lg:row-start-1 lg:m-10 lg:mr-0 lg:self-center">
          <p className="w-fit bg-ink px-2.5 py-0.5 font-pixel text-small text-on-dark max-lg:hidden">{m.learn.categories[course.category]}</p>
          <h3 className="text-h2 lg:text-h1">{course.title}</h3>
          <p aria-live="polite" className="text-secondary max-sm:line-clamp-2 sm:min-h-[3.2em]">
            {course.description}
          </p>
          <p className="flex flex-wrap gap-x-5 font-pixel text-body-lg">
            <span>{t.levels(course.levels)}</span>
            <span>{t.exercises(course.exercises)}</span>
            <span className="text-secondary lg:hidden">{m.learn.categories[course.category]}</span>
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href={course.firstHref} className={cn(buttonClasses("primary"), "whitespace-nowrap max-sm:flex-[1.25] max-sm:px-1")}>
              <span aria-hidden="true">▶</span> {t.startCourse}
            </Link>
            <Link href={`/belajar/${slug}`} className={cn(buttonClasses("secondary"), "whitespace-nowrap max-sm:flex-1 max-sm:px-1")}>
              {t.courseMap}
            </Link>
          </div>
        </div>
      </div>

      <fieldset className="grid grid-flow-dense grid-cols-4 gap-x-1 gap-y-3 p-3 sm:grid-cols-6 sm:gap-x-2 sm:gap-y-6 sm:p-5 xl:grid-cols-12">
        <legend className="sr-only">{t.worldsTitle}</legend>
        {groups.map(({ category, courses }) => (
          <div
            key={category}
            role="group"
            aria-label={m.learn.categories[category]}
            className="contents sm:col-span-(--mid) sm:grid sm:grid-cols-subgrid sm:content-start sm:gap-y-2 xl:col-span-(--wide)"
            style={{ "--mid": Math.min(6, courses.length), "--wide": courses.length } as React.CSSProperties}
          >
            <span aria-hidden="true" className="col-span-full flex items-center gap-2 overflow-hidden px-1.5 font-pixel text-body-lg whitespace-nowrap after:h-[3px] after:flex-1 after:bg-ink/20 max-sm:hidden">
              {m.learn.categories[category]}
            </span>
            {courses.map((c) => (
              <label
                key={c.slug}
                className="group relative flex cursor-pointer flex-col items-center gap-2 px-1 pt-3 pb-2 text-center max-sm:px-0 transition-colors hover:bg-surface-sunken has-checked:bg-sun-400 has-checked:shadow-(--pixel-outline) has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-sky-500"
              >
                <input type="radio" name="course" value={c.slug} checked={c.slug === slug} onChange={() => setSlug(c.slug)} className="sr-only" />
                <TrackTile track={c.slug} size={52} className="transition-transform duration-150 group-hover:-translate-y-1 group-has-checked:-translate-y-1" />
                <span className="w-full font-pixel text-small leading-tight text-ink max-[400px]:text-tiny [overflow-wrap:anywhere]">{c.title}</span>
              </label>
            ))}
          </div>
        ))}
      </fieldset>
    </div>
  );
}
