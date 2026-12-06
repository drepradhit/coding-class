import { describe, expect, it } from "vitest";
import { answerBank, missingLines } from "@/lib/answer-bank";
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
    const bank = answerBank(all[0]!, all)!;
    expect(bank).toEqual(expect.arrayContaining([".", "#"]));
    expect(bank.length).toBe(4);
    expect(bank.filter((b) => b === "#").length).toBe(1);
    expect(answerBank(all[0]!, all)).toEqual(bank);
  });
});
