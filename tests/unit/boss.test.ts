import { describe, expect, it } from "vitest";
import { pickRounds } from "@/lib/boss";
import { pixelRects, ICONS } from "@/lib/pixel";
import { useProgress } from "@/lib/progress/store";

describe("pickRounds", () => {
  it("spreads rounds over the whole area", () => {
    expect(pickRounds([1, 2, 3, 4, 5, 6, 7])).toEqual([1, 4, 7]);
    expect(pickRounds([1, 2])).toEqual([1, 2]);
  });
});

describe("boss", () => {
  it("has a square-row sprite", () => {
    expect(new Set(ICONS.bug.rows.map((r) => r.length))).toEqual(new Set([16]));
    expect(pixelRects(ICONS.bug.rows, ICONS.bug.palette).length).toBeGreaterThan(0);
  });
  it("pays XP once", () => {
    useProgress.getState().reset();
    expect(useProgress.getState().defeatBoss("css/layout")).toBe(50);
    expect(useProgress.getState().defeatBoss("css/layout")).toBe(0);
    expect(useProgress.getState().bosses["css/layout"]).toBeTruthy();
  });
});
