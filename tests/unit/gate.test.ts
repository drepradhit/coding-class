import { expect, test } from "vitest";
import { FREE_LESSONS, isLessonGated } from "@/lib/auth/gate";

test("first FREE_LESSONS lessons are open, the rest gated", () => {
  expect(FREE_LESSONS).toBe(3);
  expect(isLessonGated(0)).toBe(false);
  expect(isLessonGated(2)).toBe(false);
  expect(isLessonGated(3)).toBe(true);
  expect(isLessonGated(10)).toBe(true);
});
