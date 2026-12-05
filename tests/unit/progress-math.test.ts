import { clampPercent, ringOffset } from "@/lib/progress-math";

test("clampPercent keeps values in 0..100", () => {
  expect(clampPercent(-5)).toBe(0);
  expect(clampPercent(150)).toBe(100);
  expect(clampPercent(NaN)).toBe(0);
  expect(clampPercent(42)).toBe(42);
});

test("ringOffset maps percent to dash offset", () => {
  const c = 2 * Math.PI * 20;
  expect(ringOffset(0, 20)).toBeCloseTo(c);
  expect(ringOffset(100, 20)).toBeCloseTo(0);
  expect(ringOffset(50, 20)).toBeCloseTo(c / 2);
  expect(ringOffset(200, 20)).toBeCloseTo(0);
});
