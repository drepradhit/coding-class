type Item = { id: string; track: string };

/** "Untukmu": resume the last lesson, then the rest of that track, then the next lesson of every other track. */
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
