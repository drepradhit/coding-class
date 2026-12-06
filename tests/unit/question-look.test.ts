import { describe, expect, it } from "vitest";
import { questionLook } from "@/components/exercise/ExerciseShell";

describe("questionLook", () => {
  it("starts at the course color and gives each question its own color and pose", () => {
    const looks = ["css-box-01", "css-box-02", "css-box-03"].map((id) => questionLook(id, "sky"));
    expect(looks[0]!.tone).toBe("sky");
    expect(new Set(looks.map((l) => l.tone)).size).toBe(3);
    expect(new Set(looks.map((l) => l.pose)).size).toBe(3);
  });

  it("falls back safely for an unknown tone", () => {
    expect(questionLook("x-y-01", "purple").tone).toBe("teal");
  });
});
