import { useSyncExternalStore } from "react";
import { create } from "zustand";
import type { Avatar } from "@/lib/avatar";
import { emptyProgress, type Progress } from "./schema";
import { nextStreak } from "./streak";
import { XP, exerciseXp } from "./xp";

// Re-exported so existing imports from the store keep working.
export { emptyProgress, sanitizeProgress, progressSchema, type Progress } from "./schema";

type Actions = {
  /** Returns XP gained. `trackLessonIds` lets it award the "lulus-<track>" badge. */
  completeLesson: (lessonId: string, trackLessonIds: string[], nowIso?: string) => number;
  recordExercise: (id: string, passed: boolean, baseXp: number, nowIso?: string) => number;
  /** Returns XP gained: XP.boss the first time, 0 after. */
  defeatBoss: (key: string, nowIso?: string) => number;
  chooseRoadmap: (slug: string, branch: string | null) => void;
  visitLesson: (lessonId: string) => void;
  toggleBookmark: (lessonId: string) => void;
  setDisplayName: (name: string) => void;
  setAvatar: (avatar: Avatar) => void;
  reset: () => void;
};

const add = (list: string[], item: string) => (list.includes(item) ? list : [...list, item]);

// In-memory only: nothing persists for guests. Logged-in progress is loaded from and
// synced to the server by <ProgressSync>. See the auth/gating design doc.
export const useProgress = create<Progress & Actions>()(
  ((set, get) => {
      // Shared by every learning activity: advance the streak, pay the 7-day bonus once.
      function activity(nowIso: string, gained: number, badges: string[]) {
        const s = get();
        const streak = nextStreak(s.streak, nowIso);
        let xp = s.xp + gained;
        let nextBadges = badges.reduce(add, s.badges);
        if (streak.current >= 7 && !nextBadges.includes("streak-7")) {
          xp += XP.streak7;
          nextBadges = add(nextBadges, "streak-7");
        }
        return { streak, xp, badges: nextBadges };
      }

      return {
        ...emptyProgress(),
        completeLesson(lessonId, trackLessonIds, nowIso = new Date().toISOString()) {
          if (get().completedLessons[lessonId]) return 0;
          const completedLessons = { ...get().completedLessons, [lessonId]: nowIso };
          const track = lessonId.split("/")[0]!;
          const badges = ["hello-world"];
          if (trackLessonIds.length && trackLessonIds.every((id) => completedLessons[id])) badges.push(`lulus-${track}`);
          set({ completedLessons, ...activity(nowIso, XP.lesson, badges) });
          return XP.lesson;
        },
        recordExercise(id, passed, baseXp, nowIso = new Date().toISOString()) {
          const prev = get().exercises[id];
          const attempts = (prev?.attempts ?? 0) + 1;
          const alreadyPassed = prev?.status === "passed";
          const gained = passed ? exerciseXp(baseXp, attempts, alreadyPassed) : 0;
          const exercises = { ...get().exercises, [id]: { status: alreadyPassed || passed ? "passed" : "failed", attempts, at: nowIso } as const };
          set(passed ? { exercises, ...activity(nowIso, gained, ["latihan-pertama"]) } : { exercises });
          return gained;
        },
        defeatBoss(key, nowIso = new Date().toISOString()) {
          if (get().bosses[key]) return 0;
          set({ bosses: { ...get().bosses, [key]: nowIso }, ...activity(nowIso, XP.boss, ["boss-pertama"]) });
          return XP.boss;
        },
        chooseRoadmap: (slug, branch) =>
          set((s) => {
            const roadmaps = { ...s.roadmaps };
            if (branch) roadmaps[slug] = branch;
            else delete roadmaps[slug];
            return { roadmaps };
          }),
        visitLesson: (lessonId) => set({ lastVisited: { lessonId, at: new Date().toISOString() } }),
        toggleBookmark: (lessonId) =>
          set((s) => ({ bookmarks: s.bookmarks.includes(lessonId) ? s.bookmarks.filter((b) => b !== lessonId) : [...s.bookmarks, lessonId] })),
        setDisplayName: (displayName) => set({ displayName: displayName.slice(0, 40) }),
        setAvatar: (avatar) => set({ avatar }),
        reset: () => set(emptyProgress()),
      };
    }),
);

// Hydration signal. Server HTML and the first client render both show the "new player"
// state; once <ProgressSync> has decided (loaded the server copy, or confirmed there's
// no session) it calls markHydrated() so pages can stop hiding the real state.
let hydrated = false;
const hydrationListeners = new Set<() => void>();
export function markHydrated() {
  if (hydrated) return;
  hydrated = true;
  for (const cb of hydrationListeners) cb();
}

/** False until progress has been loaded (or confirmed absent), so pages can avoid
 * flashing the "new player" state. */
export function useHydrated() {
  return useSyncExternalStore(
    (cb) => {
      hydrationListeners.add(cb);
      return () => hydrationListeners.delete(cb);
    },
    () => hydrated,
    () => false,
  );
}
