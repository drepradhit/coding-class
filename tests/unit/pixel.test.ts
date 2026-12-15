import { describe, expect, it } from "vitest";
import { AVATAR_H, AVATAR_W, avatarPalette, avatarRows, avatarSchema, DEFAULT_AVATAR, OPTIONS, POSES, randomAvatar, type Avatar, type Pose } from "@/lib/avatar";
import { ICONS, pixelRects } from "@/lib/pixel";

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

  it("keeps every icon rectangular and fully colored", () => {
    for (const { rows, palette } of Object.values(ICONS)) {
      rows.forEach((r) => expect(r).toHaveLength(rows[0]!.length));
      expect(() => pixelRects(rows, palette)).not.toThrow();
    }
  });
});

describe("avatar", () => {
  const looks: Avatar[] = [
    DEFAULT_AVATAR,
    ...Object.entries(OPTIONS).flatMap(([part, opts]) => Object.keys(opts).map((v) => ({ ...DEFAULT_AVATAR, [part]: v }) as Avatar)),
  ];

  it("builds a 16×20 frame with a color for every pixel, for every option and pose", () => {
    for (const a of looks)
      for (const pose of Object.keys(POSES) as Pose[]) {
        const rows = avatarRows(a, pose);
        expect(rows).toHaveLength(AVATAR_H);
        rows.forEach((r) => expect(r).toHaveLength(AVATAR_W));
        expect(() => pixelRects(rows, avatarPalette(a))).not.toThrow();
      }
  });

  it("changes the picture when an option changes", () => {
    const base = avatarRows(DEFAULT_AVATAR, "idle").join();
    expect(avatarRows({ ...DEFAULT_AVATAR, hat: "crown" }, "idle").join()).not.toBe(base);
    expect(avatarRows({ ...DEFAULT_AVATAR, pants: "rok" }, "idle").join()).not.toBe(base);
    expect(avatarRows(DEFAULT_AVATAR, "walk1").join()).not.toBe(avatarRows(DEFAULT_AVATAR, "walk2").join());
  });

  it("random looks are always valid", () => {
    for (let i = 0; i < 50; i++) expect(avatarSchema.safeParse(randomAvatar()).success).toBe(true);
    expect(randomAvatar(() => 0.999).hat).toBe("headband");
  });
});

describe("snakeSlot", () => {
  it("runs left→right, then right→left on the next row", async () => {
    const { snakeSlot } = await import("@/components/map/AdventureMap");
    expect([0, 3, 4, 7, 8].map(snakeSlot)).toEqual([
      { row: 1, col: 1 },
      { row: 1, col: 4 },
      { row: 2, col: 4 },
      { row: 2, col: 1 },
      { row: 3, col: 1 },
    ]);
  }, 20_000);
});

describe("walkPath", () => {
  it("walks node by node in either direction and caps long trips", async () => {
    const { walkPath, tripSeconds } = await import("@/components/map/AdventureMap");
    expect(walkPath(1, 4)).toEqual([1, 2, 3, 4]);
    expect(walkPath(5, 3)).toEqual([5, 4, 3]);
    expect(walkPath(2, 2)).toEqual([2]);
    expect(tripSeconds(2)).toBeCloseTo(1.8);
    expect(tripSeconds(15)).toBe(3.6);
  });
});

it("numbers lessons across areas without counting boss nodes", async () => {
  const { numberLevels } = await import("@/components/map/AdventureMap");
  const level = { id: "intro", title: "Intro", module: "one", href: "/intro" };
  const levels = numberLevels([
    level,
    { ...level, id: "exam", boss: true },
    { ...level, id: "next", module: "two" },
  ]);

  expect(levels.map(({ lesson, area }) => [lesson, area])).toEqual([
    [1, 1],
    [1, null],
    [2, 2],
  ]);
});
