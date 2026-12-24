import { expect, test } from "vitest";
import { SCENES } from "@/components/marketing/CourseScene";

test("no two courses share a background or a set of moves", () => {
  const all = Object.values(SCENES);
  expect(new Set(all.map((s) => s.sky)).size).toBe(all.length);
  expect(new Set(all.map((s) => s.soil + s.grass)).size).toBe(all.length);
  expect(new Set(all.map((s) => JSON.stringify(s.logo))).size).toBe(all.length);
});
