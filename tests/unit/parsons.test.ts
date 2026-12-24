import { describe, expect, it } from "vitest";
import { checkOrder, shuffleLines } from "@/lib/parsons";

describe("shuffleLines", () => {
  it("is a stable permutation that is never already solved", () => {
    for (const id of ["a-b-01", "typescript-interface-06", "x-y-99"]) {
      for (const n of [3, 4, 7]) {
        const o = shuffleLines(id, n);
        expect([...o].sort((a, b) => a - b)).toEqual([...Array(n).keys()]);
        expect(o).not.toEqual([...Array(n).keys()]);
        expect(shuffleLines(id, n)).toEqual(o);
      }
    }
  });
});

describe("checkOrder", () => {
  it("marks each position and treats identical lines as equal", () => {
    expect(checkOrder(["a", "}", "}"], [0, 2, 1])).toEqual([true, true, true]);
    expect(checkOrder(["a", "b", "c"], [1, 0, 2])).toEqual([false, false, true]);
  });
});
