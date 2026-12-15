import { z } from "zod";
import { avatarSchema, DEFAULT_AVATAR } from "@/lib/avatar";

/** The progress shape. No React here, so server code (the sync API) can import it too. */
export const progressSchema = z.object({
  completedLessons: z.record(z.string(), z.string()),
  exercises: z.record(z.string(), z.object({ status: z.enum(["passed", "failed"]), attempts: z.number(), at: z.string() })),
  lastVisited: z.object({ lessonId: z.string(), at: z.string() }).nullable(),
  bookmarks: z.array(z.string()),
  xp: z.number(),
  streak: z.object({ current: z.number(), best: z.number(), lastActiveDate: z.string() }),
  badges: z.array(z.string()),
  displayName: z.string(),
  onboarding: z.boolean().optional(),
  careerGoal: z.string().max(32).optional(),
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

/** Anything unreadable becomes empty progress instead of crashing the app. */
export function sanitizeProgress(raw: unknown): Progress {
  const r = progressSchema.safeParse(raw);
  return r.success ? r.data : emptyProgress();
}
