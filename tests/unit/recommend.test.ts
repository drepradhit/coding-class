import { forYou, recommendations } from "@/lib/recommend";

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
