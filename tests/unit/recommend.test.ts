import { forYou, recommendations, resumePoint } from "@/lib/recommend";

const L = (id: string) => ({ id, track: id.split("/")[0]! });
const lessons = ["html/a", "html/b", "html/c", "css/a", "css/b", "js/a"].map(L);

test("new learner gets the first lesson of each track", () => {
  expect(forYou(lessons, {}, null).map((l) => l.id)).toEqual(["html/a", "css/a", "js/a"]);
});

test("continues from the last visited lesson, then its next ones", () => {
  expect(forYou(lessons, { "html/a": "x" }, "html/b").map((l) => l.id)).toEqual(["html/b", "html/c", "css/a"]);
});

test("a finished last lesson moves on to the next unfinished one", () => {
  expect(forYou(lessons, { "html/a": "x", "html/b": "x" }, "html/b")[0]!.id).toBe("html/c");
});

test("recommendations skip what the feed already shows and completed lessons", () => {
  const feed = forYou(lessons, {}, null);
  expect(recommendations(lessons, { "css/b": "x" }, feed).map((l) => l.id)).toEqual(["html/b", "html/c"]);
});

describe("resumePoint", () => {
  const L = [
    { id: "a1", track: "a" },
    { id: "a2", track: "a" },
    { id: "a3", track: "a" },
    { id: "b1", track: "b" },
  ];
  it("is null for a new player", () => {
    expect(resumePoint(L, {}, null)).toBeNull();
  });
  it("resumes the last visited unfinished level", () => {
    expect(resumePoint(L, { a1: "2026-01-01" }, "a3")).toEqual({ lesson: L[2], kind: "resume" });
  });
  it("moves to the next unfinished level of the same course, not another course", () => {
    expect(resumePoint(L, { a2: "2026-01-01" }, "a2")).toEqual({ lesson: L[2], kind: "next" });
    expect(resumePoint(L, { a2: "x", a3: "x" }, "a3")).toEqual({ lesson: L[0], kind: "next" });
  });
  it("says the course is done when every level is finished", () => {
    expect(resumePoint(L, { a1: "x", a2: "x", a3: "x" }, "a2")).toEqual({ lesson: L[1], kind: "done" });
  });
  it("falls back to the most recently finished level", () => {
    expect(resumePoint(L, { a1: "2026-01-01", b1: "2026-02-01" }, null)).toEqual({ lesson: L[3], kind: "done" });
    expect(resumePoint(L, { a1: "2026-01-01", gone: "2026-03-01" }, "gone")).toEqual({ lesson: L[1], kind: "next" });
  });
});
