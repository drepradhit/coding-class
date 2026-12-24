import { expect, test } from "vitest";
import { gradePython } from "@/lib/grade";
import { nodePython } from "@/lib/runners/node-python";

const grade = (code: string, tests: [call: string, expect: unknown][], input: string[] = []) =>
  gradePython(code, tests.map(([call, expect]) => ({ name: call, call, expect })), undefined, undefined, input, nodePython(input));

test("checks values, printed text and answers for input()", async () => {
  const r = await grade('name = input("Name: ")\nprint("Hi", name)', [["name", "Rani"], ["output", "Name: Rani\nHi Rani"], ["(1, 2)", [1, 2]], ["name", "Budi"]], ["Rani"]);
  expect(r.results.map((t) => t.passed)).toEqual([true, true, true, false]);
  expect(r.results[3]!.message).toContain("Rani");
  expect(r.logs).toEqual([{ level: "log", text: "Name: Rani\nHi Rani" }]);
});

test("a crash names the learner's line and fails every check", async () => {
  const r = await grade("price = 4000\nprint(prise)", [["price", 4000]]);
  expect(r.results[0]!.passed).toBe(false);
  expect(r.logs[0]!.text).toMatch(/^File "main.py", line 2\nNameError: name 'prise' is not defined/);
  expect((await grade("if True\n  pass", [["1", 1]])).logs[0]!.text).toMatch(/line 1\nSyntaxError/);
  expect((await grade("input()", [["1", 1]])).logs[0]!.text).toMatch(/line 1\nEOFError|EOFError/);
});
