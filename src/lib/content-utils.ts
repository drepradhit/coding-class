// Pure helpers over lesson lists, kept separate from the generated .velite data so they are unit-testable.
type Orderable = { moduleOrder: number; order: number; slug: string; module: string; moduleSlug: string };

export function sortLessons<T extends Orderable>(lessons: T[]) {
  return [...lessons].sort((a, b) => a.moduleOrder - b.moduleOrder || a.order - b.order);
}

export function groupModules<T extends Orderable>(lessons: T[]) {
  const modules: { slug: string; title: string; lessons: T[] }[] = [];
  for (const lesson of sortLessons(lessons)) {
    const last = modules.at(-1);
    if (last?.slug === lesson.moduleSlug) last.lessons.push(lesson);
    else modules.push({ slug: lesson.moduleSlug, title: lesson.module, lessons: [lesson] });
  }
  return modules;
}

export function neighbors<T extends Orderable>(lessons: T[], slug: string) {
  const sorted = sortLessons(lessons);
  const i = sorted.findIndex((l) => l.slug === slug);
  if (i < 0) return { prev: null, next: null };
  return { prev: sorted[i - 1] ?? null, next: sorted[i + 1] ?? null };
}
