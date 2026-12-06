import { describe, expect, it } from "vitest";
import { startsFromStarter, withSlots } from "@/lib/slots";

describe("withSlots", () => {
  it("replaces a write-here comment with indented slots", () => {
    expect(withSlots("<style>\n  /* tulis aturanmu di sini */\n</style>\n<h1>Hi</h1>", 2)).toEqual({
      code: "<style>\n  \n  \n</style>\n<h1>Hi</h1>",
      lines: [2, 3],
    });
  });
  it("keeps an instruction comment and puts slots under it", () => {
    expect(withSlots("function f() {\n  // 85+ is A\n}", 1)).toEqual({ code: "function f() {\n  // 85+ is A\n  \n}", lines: [3] });
  });
  it("appends slots when there is no comment", () => {
    expect(withSlots("<p>x</p>", 1)).toEqual({ code: "<p>x</p>\n", lines: [2] });
  });
});

describe("startsFromStarter", () => {
  it("is false when the solution rewrites a starter line", () => {
    expect(startsFromStarter("const d = (p) => {\n  // x\n};", "const d = (p = 1) => p;")).toBe(false);
    expect(startsFromStarter("function g(s) {\n  // x\n}", "function g(s) {\n  return 1;\n}")).toBe(true);
  });
});
