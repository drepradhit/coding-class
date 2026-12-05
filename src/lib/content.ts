import { lessons, tracks, type Lesson, type Track } from "#site/content";
import { groupModules, neighbors, sortLessons } from "./content-utils";

export type { Lesson, Track };

export const lessonUrl = (l: Pick<Lesson, "trackSlug" | "slug">) => `/belajar/${l.trackSlug}/${l.slug}`;

export const allTracks = () => [...tracks].sort((a, b) => a.order - b.order);
export const getTrack = (slug: string) => tracks.find((t) => t.slug === slug);
export const trackLessons = (slug: string) => sortLessons(lessons.filter((l) => l.trackSlug === slug));
export const trackModules = (slug: string) => groupModules(trackLessons(slug));
export const getLesson = (track: string, slug: string) =>
  lessons.find((l) => l.trackSlug === track && l.slug === slug);
export const lessonNeighbors = (track: string, slug: string) => neighbors(trackLessons(track), slug);
export const allLessons = () => lessons;

/** Stable progress key, e.g. "html/pengenalan/apa-itu-html". */
export const lessonId = (l: Pick<Lesson, "trackSlug" | "slug">) => `${l.trackSlug}/${l.slug}`;

export type LessonSummary = {
  id: string;
  track: string;
  module: string;
  title: string;
  description: string;
  href: string;
  duration: number;
  exerciseCount: number;
  tags: string[];
  codeSample: string;
  updatedAt: string;
};

/** Serializable lesson list for client components (no MDX bodies). */
export function lessonSummaries(): LessonSummary[] {
  return allTracks().flatMap((t) =>
    trackLessons(t.slug).map((l) => ({
      id: lessonId(l),
      track: l.trackSlug,
      module: l.module,
      title: l.title,
      description: l.description,
      href: lessonUrl(l),
      duration: l.duration,
      exerciseCount: l.exercises.length,
      tags: l.tags,
      codeSample: l.codeSample,
      updatedAt: l.updatedAt,
    })),
  );
}
