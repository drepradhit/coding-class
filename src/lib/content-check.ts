// Pure validation shared by scripts/content-check.ts and its unit test.
type TrackLike = { slug: string };
type LessonLike = { track: string; trackSlug: string; slug: string; path: string; exercises: string[]; body: string; locale?: string };

const STATIC_ROUTES = ["/", "/dashboard", "/belajar", "/latihan", "/playground", "/referensi", "/sertifikat", "/pengaturan"];

export function checkContent({
  tracks,
  lessons,
  exerciseIds,
  extraRoutes = [],
}: {
  tracks: TrackLike[];
  lessons: LessonLike[];
  exerciseIds: Set<string>;
  extraRoutes?: string[];
}) {
  const errors: string[] = [];
  const trackSlugs = new Set(tracks.map((t) => t.slug));
  const routes = new Set([
    ...STATIC_ROUTES,
    ...extraRoutes,
    ...tracks.map((t) => `/belajar/${t.slug}`),
    ...lessons.map((l) => `/belajar/${l.trackSlug}/${l.slug}`),
    ...[...exerciseIds].map((id) => `/latihan/${id}`),
  ]);
  const seen = new Set<string>();

  for (const l of lessons) {
    const where = `${l.path}.mdx`;
    if (!trackSlugs.has(l.trackSlug)) errors.push(`${where}: folder track "${l.trackSlug}" tidak punya file di content/tracks`);
    if (l.track !== l.trackSlug) errors.push(`${where}: track "${l.track}" tidak cocok dengan folder "${l.trackSlug}"`);
    // Translations share their Indonesian file's slug, so uniqueness is per language.
    const key = `${l.trackSlug}/${l.slug}`;
    const keyIn = `${l.locale ?? "id"}:${key}`;
    if (seen.has(keyIn)) errors.push(`${where}: slug duplikat "${key}"`);
    seen.add(keyIn);
    if ((l.locale ?? "id") !== "id" && !lessons.some((x) => (x.locale ?? "id") === "id" && x.trackSlug === l.trackSlug && x.slug === l.slug))
      errors.push(`${where}: terjemahan tanpa file bahasa Indonesia`);
    for (const id of l.exercises) if (!exerciseIds.has(id)) errors.push(`${where}: latihan "${id}" tidak ditemukan`);
    for (const [, href] of l.body.matchAll(/href:"(\/[^"#?]*)/g)) {
      const path = href!.replace(/\/$/, "") || "/";
      if (!routes.has(path) && !path.startsWith("/referensi/") && !path.startsWith("/static/"))
        errors.push(`${where}: link rusak "${href}"`);
    }
  }
  return errors;
}
