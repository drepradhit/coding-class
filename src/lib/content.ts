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
