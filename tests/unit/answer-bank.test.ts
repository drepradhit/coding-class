import { describe, expect, it } from "vitest";
import { answerBank, missingLines, nearMisses } from "@/lib/answer-bank";
import { defineExercise } from "@/lib/exercise";

const fb = (id: string, answers: string[][]) =>
  defineExercise({ id, track: "t", type: "fill-blank", code: answers.map((_, i) => `[[${i}]]`).join(" "), answers, title: "x", prompt: "x", hint: "x" });

describe("missingLines", () => {
  it("keeps only meaningful lines the starter lacks", () => {
    expect(missingLines("<style>\n</style>\n<h1>Hi</h1>", "<style>\n  h1 { color: red; }\n</style>\n<h1>Hi</h1>")).toEqual(["h1 { color: red; }"]);
    expect(missingLines("a", "a\n}\n  b\n")).toEqual(["b"]);
  });
});

describe("answerBank", () => {
  const all = [fb("t-a-01", [["."], ["#"]]), fb("t-b-01", [["let"], ["const"]]), fb("t-c-01", [["for"], ["#"]])];
  it("holds every right answer plus decoys that are never accepted answers", () => {
    const bank = answerBank(all[0]!)!;
    expect(bank).toEqual(expect.arrayContaining([".", "#"]));
    expect(bank.length).toBeGreaterThanOrEqual(4);
    expect(bank.filter((b) => b === "#").length).toBe(1);
    expect(answerBank(all[0]!)).toEqual(bank);
  });
});

describe("near-miss decoys", () => {
  it("make believable wrong versions of a line", () => {
    const line = '<a href="https://id.wikipedia.org" target="_blank">Wikipedia</a>';
    const misses = nearMisses(line);
    expect(misses).toContain('<a href="https://id.wikipedia.org" target="_new">Wikipedia</a>');
    expect(misses).toContain('<a href="https://id.wikipedia.org">Wikipedia</a>');
    expect(misses).not.toContain(line);
    expect(nearMisses("if (a === 3) {")).toEqual(expect.arrayContaining(["if (a = 3) {", "if (a === 4) {"]));
  });
  it("omits unauthored banks instead of borrowing another exercise", () => {
    const line = '<a href="https://id.wikipedia.org" target="_blank">Wikipedia</a>';
    const ch = defineExercise({ id: "t-link-01", track: "t", type: "code-challenge", runner: "html", starter: "<!-- here -->\n", solution: line, tests: ["a", "b", "c"].map((name) => ({ name, dom: { selector: "a", exists: true } })), title: "x", prompt: "x", hint: "x" });
    expect(answerBank(ch)).toBeUndefined();
  });
  it("give a repeated answer one chip per blank", () => {
    const twin = fb("t-twin-01", [["h1"], ["h1"]]);
    const bank = answerBank(twin)!;
    expect(bank.filter((b) => b === "h1").length).toBe(2);
  });
});
