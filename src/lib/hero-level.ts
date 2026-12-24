/** The little level on the landing page. Pixels; y is measured from the bottom of the stage, x is the middle of a thing unless it has a width. */
export const WORLD = 2280;
export const PLAYER_H = 80;
export const TILE = 36;

const SPEED = 0.18; // px per ms, in the air as well
const CHEER_MS = 1700;

/** Walk to x, or hop there when `hop` gives the height of the arc. */
type Step = { x: number; y: number; hop?: number };
export const START = { x: 70, y: 40 };
const STEPS: Step[] = [
  { x: 170, y: 40 },
  { x: 290, y: 40, hop: 56 }, // html
  { x: 330, y: 40 },
  { x: 430, y: 62, hop: 56 }, // first bug
  { x: 500, y: 40, hop: 30 },
  { x: 530, y: 40 },
  { x: 680, y: 76, hop: 60 }, // over the water
  { x: 740, y: 76 },
  { x: 860, y: 76, hop: 56 }, // css
  { x: 970, y: 76 },
  { x: 1100, y: 100, hop: 50 }, // platform to platform, javascript in between
  { x: 1240, y: 60, hop: 60 },
  { x: 1380, y: 40, hop: 56 },
  { x: 1420, y: 40 },
  { x: 1500, y: 80, hop: 36 }, // up the crates
  { x: 1560, y: 120, hop: 30 },
  { x: 1580, y: 120 },
  { x: 1710, y: 40, hop: 56 }, // the long way down, through react
  { x: 1750, y: 40 },
  { x: 1870, y: 40, hop: 56 }, // python
  { x: 1890, y: 40 },
  { x: 1980, y: 62, hop: 50 }, // second bug
  { x: 2050, y: 40, hop: 30 },
  { x: 2130, y: 40 }, // flag
];

export const GROUND = [
  { x: 0, w: 560, top: 40 },
  { x: 650, w: 350, top: 76 },
  { x: 1330, w: WORLD - 1330, top: 40 },
];
export const PLATFORMS = [
  { x: 1050, w: 100, top: 100 },
  { x: 1190, w: 100, top: 60 },
];
export const CRATES = [
  { x: 1480, w: 40, top: 80 },
  { x: 1520, w: 40, top: 80 },
  { x: 1560, w: 40, top: 80 },
  { x: 1520, w: 40, top: 120 },
  { x: 1560, w: 40, top: 120 },
];
/** Blocks are hit from below by the head; the others float in the way. `y` is the bottom edge. */
export const LOGOS = [
  { track: "html", x: 230, y: 176, block: true },
  { track: "css", x: 800, y: 212, block: true },
  { track: "javascript", x: 1170, y: 186, block: false },
  { track: "react", x: 1640, y: 176, block: false },
  { track: "python", x: 1810, y: 176, block: true },
];
export const BUGS = [
  { x: 430, y: 40 },
  { x: 1980, y: 40 },
];
export const FLAG = 2170;

let clock = 0;
const SEGMENTS = STEPS.map((to, i) => {
  const from = STEPS[i - 1] ?? START;
  const start = clock;
  clock += (to.x - from.x) / SPEED;
  return { from, to, start, end: clock };
});
export const RUN_MS = clock;
export const LOOP_MS = RUN_MS + CHEER_MS;

/** Where the feet are, and how long ago they last landed. */
export function playerAt(ms: number) {
  const i = SEGMENTS.findIndex((s) => ms < s.end);
  if (i < 0) return { x: STEPS.at(-1)!.x, y: STEPS.at(-1)!.y, air: false, landed: Infinity };
  const { from, to, start, end } = SEGMENTS[i]!;
  const p = (ms - start) / (end - start);
  const hop = to.hop ?? 0;
  return {
    x: from.x + (to.x - from.x) * p,
    y: from.y + (to.y - from.y) * p + 4 * hop * p * (1 - p),
    air: hop > 0,
    landed: SEGMENTS[i - 1]?.to.hop ? ms - start : Infinity,
  };
}

/** Bugs pace up and down, and are exactly under the feet when the player comes down. */
export function bugOffset(bug: { x: number }, playerX: number) {
  const left = Math.max(0, bug.x - playerX) % 120;
  return left < 60 ? left / 2 : (120 - left) / 2;
}
