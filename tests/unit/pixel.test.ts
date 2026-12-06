import { describe, expect, it } from "vitest";
import { ICONS, pixelRects, SPRITE, SPRITE_PALETTE } from "@/lib/pixel";

describe("pixelRects", () => {
  it("merges runs and skips transparent pixels", () => {
    expect(pixelRects(["aa.b"], { a: "red", b: "blue" })).toEqual([
      { x: 0, y: 0, w: 2, fill: "red" },
      { x: 3, y: 0, w: 1, fill: "blue" },
    ]);
  });

  it("throws on a key missing from the palette", () => {
    expect(() => pixelRects(["z"], {})).toThrow(/"z"/);
  });

  it("keeps every sprite and icon rectangular and fully colored", () => {
    for (const rows of Object.values(SPRITE)) {
      expect(rows).toHaveLength(18);
      rows.forEach((r) => expect(r).toHaveLength(16));
      expect(() => pixelRects(rows, SPRITE_PALETTE)).not.toThrow();
    }
    for (const { rows, palette } of Object.values(ICONS)) {
      rows.forEach((r) => expect(r).toHaveLength(rows[0]!.length));
      expect(() => pixelRects(rows, palette)).not.toThrow();
    }
  });
});
