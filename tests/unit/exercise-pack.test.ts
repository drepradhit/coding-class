import { blank, quiz } from "@/lib/exercise-pack";

test("pack helpers build valid bilingual exercises", () => {
  const t = { title: "t", prompt: "p", hint: "h" };
  const opts: [string, string][] = [["a", "x"], ["b", "x"], ["c", "x"], ["d", "x"]];
  const q = quiz("python-x-01", 2, { ...t, options: opts }, { ...t, options: opts });
  expect(q.track).toBe("python");
  expect(q.type === "quiz" && q.options.map((o) => o.correct)).toEqual([false, false, true, false]);
  expect(blank("sql-x-01", "SELECT [[0]]", [["*"]], t, t).en?.title).toBe("t");
});
