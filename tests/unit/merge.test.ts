import { expect, test } from "vitest";
import { mergeProgress } from "@/lib/progress/merge";
import { emptyProgress } from "@/lib/progress/store";

test("mergeProgress unions records and takes the max of counters", () => {
  const a = { ...emptyProgress(), xp: 50, completedLessons: { "html/intro": "t1" }, badges: ["hello-world"] };
  const b = { ...emptyProgress(), xp: 30, completedLessons: { "css/box": "t2" }, badges: ["latihan-pertama"] };
  const m = mergeProgress(a, b);
  expect(m.xp).toBe(50);
  expect(Object.keys(m.completedLessons).sort()).toEqual(["css/box", "html/intro"]);
  expect(m.badges.sort()).toEqual(["hello-world", "latihan-pertama"]);
});

test("mergeProgress keeps best streak and non-empty displayName", () => {
  const a = { ...emptyProgress(), streak: { current: 3, best: 5, lastActiveDate: "2026-12-01" }, displayName: "Andre" };
  const b = { ...emptyProgress(), streak: { current: 1, best: 2, lastActiveDate: "2026-12-09" } };
  const m = mergeProgress(a, b);
  expect(m.streak.best).toBe(5);
  expect(m.displayName).toBe("Andre");
});

test("mergeProgress keeps a passed exercise over a failed one", () => {
  const a = { ...emptyProgress(), exercises: { q1: { status: "failed" as const, attempts: 1, at: "t1" } } };
  const b = { ...emptyProgress(), exercises: { q1: { status: "passed" as const, attempts: 2, at: "t2" } } };
  const m = mergeProgress(a, b);
  expect(m.exercises.q1!.status).toBe("passed");
});
