/** Pixel art as rows of palette keys; "." is transparent. Colors are CSS values (tokens where they exist). */
export type PixelMap = readonly string[];
export type Palette = Record<string, string>;

export type PixelRect = { x: number; y: number; w: number; fill: string };

/** Merges horizontal runs of one color into a single rect, so a 16×20 avatar is ~70 rects, not ~200. */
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

export const ICONS: Record<"heart" | "heartEmpty" | "coin" | "cloud" | "star" | "note" | "pc" | "bug", { rows: PixelMap; palette: Palette }> = {
  // The area boss: a big bug you squash by answering right.
  bug: {
    rows: [
      "..k..........k..",
      "...k........k...",
      "....kkkkkkkk....",
      "...krrrrrrrrk...",
      "..krrwkrrkwrrk..",
      "..krrwwrrwwrrk..",
      "kkkrrrrrrrrrrkkk",
      "...krrkkkkrrk...",
      "kkkrrkwkkwkrrkkk",
      "...krrrrrrrrk...",
      "kkkrsrrrrrrsrkkk",
      "...krrrrrrrrk...",
      "....kkkkkkkk....",
      "...kk......kk...",
    ],
    palette: { k: "var(--ink)", r: "var(--coral-500)", w: "#ffffff", s: "var(--sun-400)" },
  },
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
  star: {
    rows: ["...k...", "..kyk..", ".kyyyk.", "kyywyyk", ".kyyyk.", "..kyk..", "...k..."],
    palette: { k: "var(--ink)", y: "var(--sun-400)", w: "#ffffff" },
  },
  note: {
    rows: ["...kk.", "...k.k", "...k..", "...k..", ".kkk..", "kkkk..", ".kk..."],
    palette: { k: "var(--ink)" },
  },
  pc: {
    rows: ["kkkkkkkkkk", "kbbbbbbbbk", "kbkbbbbkbk", "kbbbbbbbbk", "kbbkkkkbbk", "kbbbbbbbbk", "kkkkkkkkkk", "....kk....", "..kkkkkk.."],
    palette: { k: "var(--ink)", b: "var(--sky-500)" },
  },
  coin: {
    rows: [".kkkk.", "kywyyk", "kwyYyk", "kyyYyk", "kyyyyk", ".kkkk."],
    palette: { k: "var(--ink)", y: "var(--sun-400)", Y: "#d99a12", w: "#fff3c4" },
  },
};
