import { test, expect } from "vitest";
import { sprites } from "@/components/shell/TechIcon";
import { TRACKS } from "@/lib/tracks";
import { validEmail } from "@/lib/auth/email";
import { goals, goalLink } from "@/lib/auth/goals";
import { ROADMAPS } from "@/lib/roadmaps";
import { emptyProgress, sanitizeProgress } from "@/lib/progress/schema";
import { mergeProgress } from "@/lib/progress/merge";
test("every course and provider has a unique silhouette", () => {
  expect(Object.keys(sprites).sort()).toEqual(
    [...Object.keys(TRACKS), "google", "github"].sort(),
  );
  const shapes = Object.values(sprites).map((x) => x.replace(/[a-z]/g, "#"));
  expect(new Set(shapes).size).toBe(shapes.length);
  for (const shape of shapes) {
    expect(shape.split("/").length).toBeLessThanOrEqual(14);
    expect(
      Math.max(...shape.split("/").map((r) => r.length)),
    ).toBeLessThanOrEqual(14);
  }
});
test("all goals have working destinations", () => {
  const links = [
    "/belajar",
    "/belajar/cyber",
    ...ROADMAPS.map((r) => "/roadmap/" + r.slug),
  ];
  expect(goals.map(([slug]) => goalLink(slug)).sort()).toEqual(links.sort());
});
test("existing accounts do not inherit onboarding or goals from local state", () => {
  const old = sanitizeProgress({
    ...emptyProgress(),
    xp: 99,
    displayName: "Ada",
  });
  const merged = mergeProgress(old, {
    ...emptyProgress(),
    careerGoal: "cyber",
    onboarding: true,
  });
  expect(merged.onboarding).toBeFalsy();
  expect(merged.careerGoal).toBeUndefined();
  expect(merged.xp).toBe(99);
  expect(merged.displayName).toBe("Ada");
  expect(
    mergeProgress({ ...old, onboarding: true }, emptyProgress()).onboarding,
  ).toBe(true);
});
test("reject malformed emails but accept aliases", () => {
  for (const address of [
    "a@localhost",
    "@example.com",
    "x@@abc.org",
    "a b@foo.com",
    "a.".repeat(33) + "b@test.com",
  ])
    expect(validEmail(address)).toBe(false);
  expect(validEmail("abc+tag@sub.example.org")).toBe(true);
});
