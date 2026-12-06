import { blank, challenge, quiz } from "@/lib/exercise-pack";

test("pack helpers build valid bilingual exercises", () => {
  const t = { title: "t", prompt: "p", hint: "h" };
  const opts: [string, string][] = [["a", "x"], ["b", "x"], ["c", "x"], ["d", "x"]];
  const q = quiz("python-x-01", 2, { ...t, options: opts }, { ...t, options: opts });
  expect(q.track).toBe("python");
  expect(q.type === "quiz" && q.options.map((o) => o.correct)).toEqual([false, false, true, false]);
  expect(blank("sql-x-01", "SELECT [[0]]", [["*"]], t, t).en?.title).toBe("t");
});

test("challenge names each check from the Indonesian test names", () => {
  const t = { title: "t", prompt: "p", hint: "h" };
  const checks = [1, 2, 3].map((n) => ({ call: `f(${n})`, expect: n }));
  const c = challenge("javascript-x-01", "js", { starter: "", solution: "", checks }, { ...t, tests: ["a", "b", "c"] }, { ...t, tests: ["A", "B", "C"] });
  expect(c.type === "code-challenge" && c.tests.map((x) => x.name)).toEqual(["a", "b", "c"]);
  expect(c.en?.tests).toEqual(["A", "B", "C"]);
});
