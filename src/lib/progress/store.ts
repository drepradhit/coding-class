import { z } from "zod";
import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import { avatarSchema, DEFAULT_AVATAR, type Avatar } from "@/lib/avatar";
import { nextStreak } from "./streak";
import { XP, exerciseXp } from "./xp";

const progressSchema = z.object({
  completedLessons: z.record(z.string(), z.string()),
  exercises: z.record(z.string(), z.object({ status: z.enum(["passed", "failed"]), attempts: z.number(), at: z.string() })),
  lastVisited: z.object({ lessonId: z.string(), at: z.string() }).nullable(),
  bookmarks: z.array(z.string()),
  xp: z.number(),
  streak: z.object({ current: z.number(), best: z.number(), lastActiveDate: z.string() }),
  badges: z.array(z.string()),
  displayName: z.string(),
  // .catch: saves from before avatars existed (or a broken avatar) keep their progress and get Bit.
  avatar: avatarSchema.catch(DEFAULT_AVATAR),
  // "<track>/<module>" -> when the area boss was beaten. .catch: older saves have none.
  bosses: z.record(z.string(), z.string()).catch({}),
  // Roadmap slug -> chosen branch id.
  roadmaps: z.record(z.string(), z.string()).catch({}),
});
export type Progress = z.infer<typeof progressSchema>;

export const emptyProgress = (): Progress => ({
  completedLessons: {},
  exercises: {},
  lastVisited: null,
  bookmarks: [],
  xp: 0,
  streak: { current: 0, best: 0, lastActiveDate: "" },
  badges: [],
  displayName: "",
  avatar: DEFAULT_AVATAR,
  bosses: {},
  roadmaps: {},
});

/** Anything unreadable in localStorage becomes empty progress instead of crashing the app. */
export function sanitizeProgress(raw: unknown): Progress {
  const r = progressSchema.safeParse(raw);
  return r.success ? r.data : emptyProgress();
}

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

const safeStorage: StateStorage = {
  getItem: (k) => {
    try {
      const v = localStorage.getItem(k);
      if (v !== null) JSON.parse(v); // unreadable JSON is treated as "no saved progress"
      return v;
    } catch {
      return null;
    }
  },
  setItem: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      // Storage full or blocked: progress stays in memory for this session.
    }
  },
  removeItem: (k) => {
    try {
      localStorage.removeItem(k);
    } catch {}
  },
};

const add = (list: string[], item: string) => (list.includes(item) ? list : [...list, item]);

export const useProgress = create<Progress & Actions>()(
  persist(
    (set, get) => {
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
    },
    {
      name: "cc-progress-v1",
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      // Rehydrated by <ProgressHydrator> after mount so server HTML and the first client render match.
      skipHydration: true,
      merge: (persisted, current) => ({ ...current, ...sanitizeProgress(persisted) }),
    },
  ),
);

/** False until saved progress is loaded, so pages can avoid flashing the "new player" state. */
export function useHydrated() {
  return useSyncExternalStore(
    (cb) => useProgress.persist.onFinishHydration(cb),
    () => useProgress.persist.hasHydrated(),
    () => false,
  );
}
