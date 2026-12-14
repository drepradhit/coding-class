import { deepEqual } from "@/lib/deep-equal";
import { checkBlank, parseBlanks } from "@/lib/fill-blank";
import { exerciseXp, levelFromXp, levelProgress } from "@/lib/progress/xp";
import { jakartaDate, nextStreak } from "@/lib/progress/streak";

describe("xp & level", () => {
  test("level = floor(sqrt(xp / 50)) + 1", () => {
    expect(levelFromXp(0)).toBe(1);
    expect(levelFromXp(49)).toBe(1);
    expect(levelFromXp(50)).toBe(2);
    expect(levelFromXp(200)).toBe(3);
    expect(levelFromXp(1240)).toBe(5);
  });
  test("progress inside a level", () => {
    expect(levelProgress(0)).toBe(0);
    expect(levelProgress(125)).toBeCloseTo((125 - 50) / (200 - 50));
  });
  test("exercise xp: full on first try, 10 after retries, 0 when already passed", () => {
    expect(exerciseXp(20, 1, false)).toBe(20);
    expect(exerciseXp(30, 1, false)).toBe(30);
    expect(exerciseXp(20, 3, false)).toBe(10);
    expect(exerciseXp(20, 1, true)).toBe(0);
  });
});

describe("streak in Asia/Jakarta", () => {
  test("jakartaDate uses UTC+7", () => {
    expect(jakartaDate("2026-12-06T16:59:00Z")).toBe("2026-12-06");
    expect(jakartaDate("2026-12-06T17:00:00Z")).toBe("2026-12-07");
  });
  const s = (current: number, lastActiveDate: string, best = current) => ({ current, best, lastActiveDate });
  test("same day keeps the streak", () => {
    expect(nextStreak(s(3, "2026-12-07"), "2026-12-07T10:00:00Z")).toEqual(s(3, "2026-12-07"));
  });
  test("next Jakarta day increments, even when UTC is still the same day", () => {
    // 23:30 UTC on Dec 6 is 06:30 WIB on Dec 7.
    expect(nextStreak(s(3, "2026-12-06"), "2026-12-06T23:30:00Z")).toEqual(s(4, "2026-12-07"));
  });
  test("a skipped day resets to 1 and keeps best", () => {
    expect(nextStreak(s(5, "2026-12-01", 9), "2026-12-07T03:00:00Z")).toEqual(s(1, "2026-12-07", 9));
  });
  test("first activity starts at 1", () => {
    expect(nextStreak(s(0, ""), "2026-12-07T03:00:00Z")).toEqual(s(1, "2026-12-07", 1));
  });
  test("month and year boundaries", () => {
    expect(nextStreak(s(2, "2026-12-31"), "2027-01-01T01:00:00Z").current).toBe(3);
  });
});

describe("fill-blank", () => {
  test("parses blanks in order", () => {
    expect(parseBlanks("<[[0]]>Hai</[[1]]>")).toEqual([{ text: "<" }, { blank: 0 }, { text: ">Hai</" }, { blank: 1 }, { text: ">" }]);
  });
  test("accepts reasonable variations", () => {
    expect(checkBlank(" H1 ", ["h1"], "html-pengenalan-02")).toBe(true);
    expect(checkBlank("'merah'", ['"merah"'])).toBe(false);
    expect(checkBlank("a  b", ["a b"],"uiux-apa-02")).toBe(true);
    expect(checkBlank("h2", ["h1"])).toBe(false);
    expect(checkBlank("", ["h1"])).toBe(false);
  });
});

describe("deepEqual", () => {
  test("compares nested values like test expectations need", () => {
    expect(deepEqual([1, { a: [2] }], [1, { a: [2] }])).toBe(true);
    expect(deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true);
    expect(deepEqual([1, 2], [1, 2, 3])).toBe(false);
    expect(deepEqual({ a: undefined }, {})).toBe(false);
    expect(deepEqual(NaN, NaN)).toBe(true);
    expect(deepEqual("6", 6)).toBe(false);
    expect(deepEqual(null, {})).toBe(false);
  });
});
