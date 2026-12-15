import { DEFAULT_AVATAR } from "@/lib/avatar";
import type { Progress } from "./store";

const laterIso = (x: string, y: string) => (x > y ? x : y);
const unionList = (a: string[], b: string[]) => [...new Set([...a, ...b])];

/** Merge two progress blobs without losing anything: union records/lists, keep the
 * better counters, prefer a "passed" exercise, and keep a chosen name/avatar.
 * Used once when a guest logs in (local session + server copy). */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const exercises: Progress["exercises"] = { ...a.exercises };
  for (const [id, be] of Object.entries(b.exercises)) {
    const ae = exercises[id];
    if (!ae) {
      exercises[id] = be;
    } else {
      exercises[id] = {
        status: ae.status === "passed" || be.status === "passed" ? "passed" : "failed",
        attempts: Math.max(ae.attempts, be.attempts),
        at: laterIso(ae.at, be.at),
      };
    }
  }

  const lastVisited =
    a.lastVisited && b.lastVisited
      ? laterIso(a.lastVisited.at, b.lastVisited.at) === a.lastVisited.at
        ? a.lastVisited
        : b.lastVisited
      : (a.lastVisited ?? b.lastVisited);

  const avatarA = JSON.stringify(a.avatar) !== JSON.stringify(DEFAULT_AVATAR);

  return {
    completedLessons: { ...b.completedLessons, ...a.completedLessons },
    exercises,
    lastVisited,
    bookmarks: unionList(a.bookmarks, b.bookmarks),
    xp: Math.max(a.xp, b.xp),
    streak: {
      best: Math.max(a.streak.best, b.streak.best),
      current: Math.max(a.streak.current, b.streak.current),
      lastActiveDate: laterIso(a.streak.lastActiveDate, b.streak.lastActiveDate),
    },
    badges: unionList(a.badges, b.badges),
    onboarding: a.onboarding,
    careerGoal: a.careerGoal,
    displayName: a.displayName || b.displayName,
    avatar: avatarA ? a.avatar : b.avatar,
    bosses: { ...b.bosses, ...a.bosses },
    roadmaps: { ...b.roadmaps, ...a.roadmaps },
  };
}
