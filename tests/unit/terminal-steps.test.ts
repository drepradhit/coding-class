import { createShell, run } from "@/lib/terminal/shell";
import { advance, failing } from "@/lib/terminal/steps";
import { fightable } from "@/lib/boss";
import { defineExercise } from "@/lib/exercise";
import { localizeExercise } from "@/lib/exercises";

const steps = [{ check: [{ dir: "toko-kue" }] }, { check: [{ cwd: "toko-kue" }] }, { check: [{ dir: "toko-kue/css" }] }];
const after = (...c: string[]) => c.reduce((s, x) => run(s, x).shell, createShell({}));

test("accepts any route to the same state", () => {
  expect(advance(steps, 0, after("mkdir ./toko-kue/"), [])).toBe(1);
  expect(advance(steps, 1, after("mkdir -p toko-kue/css", "cd toko-kue"), [])).toBe(3);
});
test("does not advance on the wrong folder", () => {
  expect(advance(steps, 0, after("mkdir toko"), [])).toBe(0);
});
test("one command never answers two command steps", () => {
  expect(advance([{ check: [{ ran: "ls" }] }, { check: [{ ran: "ls" }] }], 0, after(), ["ls"])).toBe(1);
});
test("names what is still missing", () => {
  expect(failing([{ dir: "a" }, { missing: "b" }], after("mkdir b"), [])).toEqual([{ dir: "a" }, { missing: "b" }]);
  expect(failing([{ file: "a.txt", has: "halo" }], after("echo hai > a.txt"), [])).toHaveLength(1);
  expect(failing([{ file: "a.txt", has: "halo" }], after("echo halo dunia > a.txt"), [])).toHaveLength(0);
  expect(failing([{ file: "a" }], after("mkdir a"), [])).toHaveLength(1);
});
test("ran needs the command itself", () => {
  expect(failing([{ ran: "pwd" }], after(), [])).toHaveLength(1);
  expect(failing([{ ran: "pwd" }], after(), ["pwd"])).toHaveLength(0);
});
test("labs stay out of boss fights", () => {
  expect(fightable({ type: "terminal" } as never)).toBe(false);
  expect(fightable({ type: "quiz" } as never)).toBe(true);
});
test("translates the steps", () => {
  const hints: [string, string, string] = ["a", "b", "c"];
  const e = defineExercise({
    id: "mulai-ngoding-x-01", track: "mulai-ngoding", type: "terminal", title: "t", prompt: "p", hint: "h",
    files: { a: { "b.txt": "" } }, goal: "pohon",
    steps: [{ text: "Buat", check: [{ dir: "x" }], hints, solution: "mkdir x" }],
    en: { title: "T", prompt: "P", hint: "H", goal: "tree", steps: [{ text: "Create", hints: ["1", "2", "3"] }] },
  });
  expect(localizeExercise(e, "en")).toMatchObject({ title: "T", goal: "tree", steps: [{ text: "Create", hints: ["1", "2", "3"], solution: "mkdir x" }] });
  expect(localizeExercise(e, "id")).toMatchObject({ goal: "pohon", steps: [{ text: "Buat" }] });
});
