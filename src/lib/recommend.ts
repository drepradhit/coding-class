type Item = { id: string; track: string };

export function forYou<T extends Item>(lessons: T[], completed: Record<string, string>, lastVisited: string | null, limit = 3) {
  const open = lessons.filter((l) => !completed[l.id]);
  const picked: T[] = [];
  const push = (l?: T) => l && !picked.includes(l) && picked.length < limit && picked.push(l);
  const last = lessons.findIndex((l) => l.id === lastVisited);
  if (last >= 0) {
    const track = lessons[last]!.track;
    open.filter((l) => l.track === track && lessons.indexOf(l) >= last).forEach(push);
  }
  for (const track of new Set(lessons.map((l) => l.track))) push(open.find((l) => l.track === track));
  return picked;
}

export function recommendations<T extends Item>(lessons: T[], completed: Record<string, string>, shown: T[], limit = 3) {
  const ids = new Set(shown.map((l) => l.id));
  return lessons.filter((l) => !completed[l.id] && !ids.has(l.id)).slice(0, limit);
}

export function resumePoint<T extends Item>(lessons: T[], completed: Record<string, string>, lastVisited: string | null) {
  const recent = lessons.filter((l) => completed[l.id]).sort((a, b) => completed[b.id]!.localeCompare(completed[a.id]!))[0];
  const last = lessons.find((l) => l.id === lastVisited) ?? recent;
  if (!last) return null;
  if (!completed[last.id]) return { lesson: last, kind: "resume" as const };
  const course = lessons.filter((l) => l.track === last.track);
  const next = course.slice(course.indexOf(last)).find((l) => !completed[l.id]) ?? course.find((l) => !completed[l.id]);
  return next ? { lesson: next, kind: "next" as const } : { lesson: last, kind: "done" as const };
}
