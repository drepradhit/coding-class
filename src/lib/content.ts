import { lessons, tracks, type Lesson, type Track } from "#site/content";
import type { Locale } from "./i18n/locale";
import { groupModules, neighbors, sortLessons } from "./content-utils";
import { TRACKS } from "./tracks";

export type { Lesson, Track };

export const lessonUrl = (l: Pick<Lesson, "trackSlug" | "slug">) => `/belajar/${l.trackSlug}/${l.slug}`;

// Indonesian files define what exists and in which order; other locales replace them file by file.
const source = <T extends { locale: string }>(list: T[]) => list.filter((x) => x.locale === "id");

function localTrack(t: Track, locale: Locale) {
  return locale === "id" ? t : (tracks.find((x) => x.locale === locale && x.slug === t.slug) ?? t);
}
function localLesson(l: Lesson, locale: Locale) {
  return locale === "id" ? l : (lessons.find((x) => x.locale === locale && x.trackSlug === l.trackSlug && x.slug === l.slug) ?? l);
}

const ORDER = Object.keys(TRACKS);
export const allTracks = (locale: Locale = "id") =>
  source(tracks)
    .filter((t) => ORDER.includes(t.slug))
    .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug))
    .map((t) => localTrack(t, locale));
export const getTrack = (slug: string, locale: Locale = "id") => allTracks(locale).find((t) => t.slug === slug);
export const trackLessons = (slug: string, locale: Locale = "id") =>
  sortLessons(source(lessons).filter((l) => l.trackSlug === slug)).map((l) => localLesson(l, locale));
export const trackModules = (slug: string, locale: Locale = "id") => groupModules(trackLessons(slug, locale));
export const getLesson = (track: string, slug: string, locale: Locale = "id") => {
  const l = source(lessons).find((x) => x.trackSlug === track && x.slug === slug);
  return l && localLesson(l, locale);
};
export const lessonNeighbors = (track: string, slug: string, locale: Locale = "id") => neighbors(trackLessons(track, locale), slug);
export const allLessons = (locale: Locale = "id") => source(lessons).map((l) => localLesson(l, locale));

/** Stable progress key, e.g. "html/pengenalan/apa-itu-html". The same in every language. */
export const lessonId = (l: Pick<Lesson, "trackSlug" | "slug">) => `${l.trackSlug}/${l.slug}`;

export type LessonSummary = {
  id: string;
  track: string;
  module: string;
  /** Language-independent module key, for grouping levels into areas. */
  moduleSlug: string;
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
export function lessonSummaries(locale: Locale = "id"): LessonSummary[] {
  return allTracks(locale).flatMap((t) =>
    trackLessons(t.slug, locale).map((l) => ({
      id: lessonId(l),
      track: l.trackSlug,
      module: l.module,
      moduleSlug: l.moduleSlug,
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
