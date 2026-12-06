/** Pixel art as rows of palette keys; "." is transparent. Colors are CSS values (tokens where they exist). */
export type PixelMap = readonly string[];
export type Palette = Record<string, string>;

export type PixelRect = { x: number; y: number; w: number; fill: string };

/** Merges horizontal runs of one color into a single rect, so a 16×18 sprite is ~60 rects, not ~200. */
export function pixelRects(rows: PixelMap, palette: Palette): PixelRect[] {
  const out: PixelRect[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const key = row[x]!;
      let w = 1;
      while (row[x + w] === key) w++;
      if (key !== ".") {
        const fill = palette[key];
        if (!fill) throw new Error(`pixel: no color for "${key}"`);
        out.push({ x, y, w, fill });
      }
      x += w;
    }
  });
  return out;
}

export const SPRITE_PALETTE: Palette = {
  k: "var(--ink)",
  c: "var(--teal-500)",
  C: "var(--teal-700)",
  h: "#3a2a2e",
  s: "#c68a5e",
  S: "#a56e48",
  r: "var(--coral-400)",
  m: "var(--coral-700)",
  w: "#ffffff",
  p: "var(--sky-500)",
  P: "var(--sky-700)",
};

const HEAD_TOP = ["....kkkkkkkk....", "...kcccccccck...", "..kcccccccccck..", "..kcchhhhhhcck..", "..kchsssssshck.."];
const LEGS = ["..kkkkkkkkkkkk..", "...kpppkkpppk...", "...kPPPkkPPPk...", "..kkkkk..kkkkk.."];

/** The learner's buddy, 16×18. Idle, thinking (looks aside, flat mouth) and happy (eyes ^^, arms up). */
export const SPRITE: Record<"idle" | "think" | "happy", PixelMap> = {
  idle: [
    ...HEAD_TOP,
    "..kcssksskssck..",
    "..kcrssssssrck..",
    "..kcskssssksck..",
    "...kcskkkksck...",
    "....kkSSSSkk....",
    "...kCccccccCk...",
    "..kcCccwwccCck..",
    ".kscCccccccCcsk.",
    "..kcCccccccCck..",
    ...LEGS,
  ],
  think: [
    ...HEAD_TOP,
    "..kcskssskssck..",
    "..kcrssssssrck..",
    "..kcssskksssck..",
    "...kcssssssck...",
    "....kkSSSSkk....",
    "...kCccccccCk...",
    "..kcCccwwccCcks.",
    ".kscCccccccCcks.",
    "..kcCccccccCck..",
    ...LEGS,
  ],
  happy: [
    ...HEAD_TOP,
    "..kcskksskksck..",
    "..kcrssssssrck..",
    "..kcskmmmmksck..",
    ".kskcskkkkscksk.",
    ".ks.kkSSSSkk.sk.",
    ".kckCccccccCkck.",
    ".kkcCccwwccCckk.",
    "..kcCccccccCck..",
    "..kcCccccccCck..",
    ...LEGS,
  ],
};

export const ICONS: Record<"heart" | "heartEmpty" | "coin" | "cloud", { rows: PixelMap; palette: Palette }> = {
  cloud: {
    rows: ["......wwww......", "....wwwwwwww....", "..wwwwwwwwwwww..", ".wwwwwwwwwwwwww.", "wwwwwwwwwwwwwwww", ".bbbbbbbbbbbbbb."],
    palette: { w: "#ffffff", b: "var(--sky-50)" },
  },
  heart: {
    rows: [".kk.kk.", "kwrkrrk", "krrrrrk", ".krrrk.", "..krk..", "...k..."],
    palette: { k: "var(--ink)", r: "var(--coral-500)", w: "#ffffff" },
  },
  heartEmpty: {
    rows: [".kk.kk.", "keekeek", "keeeeek", ".keeek.", "..kek..", "...k..."],
    palette: { k: "var(--ink)", e: "var(--surface-sunken)" },
  },
  coin: {
    rows: [".kkkk.", "kywyyk", "kwyYyk", "kyyYyk", "kyyyyk", ".kkkk."],
    palette: { k: "var(--ink)", y: "var(--sun-400)", Y: "#d99a12", w: "#fff3c4" },
  },
};
