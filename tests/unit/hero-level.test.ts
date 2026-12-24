import { CRATES, GROUND, LOGOS, LOOP_MS, PLATFORMS, playerAt, PLAYER_H, RUN_MS, TILE, WORLD } from "@/lib/hero-level";

const surfaces = [...GROUND, ...PLATFORMS, ...CRATES];
const frames = Array.from({ length: Math.ceil(RUN_MS / 4) }, (_, i) => playerAt(i * 4));
const over = (x: number) => surfaces.filter((s) => x >= s.x && x <= s.x + s.w);

test("the player always walks on something and never sinks into it", () => {
  for (const { x, y, air } of frames) {
    const tops = over(x).map((s) => s.top);
    if (!air) expect(tops, `walking at ${x}`).toContain(y);
    expect(y, `inside the ground at ${x}`).toBeGreaterThanOrEqual(Math.max(0, ...tops) - 0.01);
  }
});

test("the route leaves the ground, climbs and crosses water", () => {
  expect(new Set(frames.filter((f) => !f.air).map((f) => f.y)).size).toBeGreaterThanOrEqual(3);
  expect(frames.some((f) => !over(f.x).length)).toBe(true);
  expect(frames.at(-1)!.x).toBeLessThan(WORLD);
  expect(LOOP_MS).toBeLessThan(15_000);
});

for (const { track, x, y, block } of LOGOS)
  test(`${track} is ${block ? "hit from below" : "picked up in the air"}`, () => {
    const at = frames.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a));
    const head = at.y + PLAYER_H;
    expect(at.air).toBe(true);
    if (block) {
      expect(head).toBeCloseTo(y, 0);
      for (const f of frames.filter((f) => Math.abs(f.x - x) < TILE / 2)) expect(f.y + PLAYER_H).toBeLessThanOrEqual(y + 0.5);
    } else {
      expect(head).toBeGreaterThan(y);
      expect(at.y).toBeLessThan(y + TILE);
    }
  });
