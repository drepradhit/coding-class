import { contrastRatio, hexToRgb } from "../contrast";

export const GRID = 8;
export const SIZES = [12, 14, 16, 20, 24, 32, 40];
export const RADII = [0, 4, 8, 16, 24];
export const PALETTE = {
  white: "#ffffff",
  mist: "#f3f4f6",
  silver: "#9ca3af",
  slate: "#4b5563",
  ink: "#111827",
  blue: "#2563eb",
  sky: "#dbeafe",
  green: "#15803d",
  mint: "#dcfce7",
  red: "#b91c1c",
  rose: "#fee2e2",
  yellow: "#facc15",
} as const;
export type Color = keyof typeof PALETTE;
export type Kind = "box" | "text" | "button";
/** Boxes ignore the text fields, texts ignore `fill` and `radius`. */
export type Layer = { id: string; kind: Kind; name: string; x: number; y: number; w: number; h: number; fill: Color; color: Color; size: number; bold: boolean; radius: number; text: string };
export type Frame = { w: number; h: number; fill: Color };
export type Edge = "left" | "center" | "right";
export type Prop = "x" | "y" | "w" | "h" | "fill" | "color" | "size" | "bold" | "radius" | "text";
export type Check =
  | { layer: string; only?: Prop[] }
  | { gap: [above: string, below: string]; px: number }
  | { align: string[]; edge: Edge }
  | { contrast: string; min: number }
  | { bigger: [string, string]; by: number }
  | { gone: string };

export type Problem =
  | { kind: "missing"; layer: Layer }
  | { kind: "extra"; layer: Layer }
  | { kind: "prop"; layer: Layer; prop: Prop; got: string | number | boolean; want: string | number | boolean }
  | { kind: "gap"; a: Layer; b: Layer; got: number; want: number }
  | { kind: "align"; a: Layer; b: Layer; edge: Edge; off: number }
  | { kind: "contrast"; layer: Layer; got: number; want: number }
  | { kind: "bigger"; a: Layer; b: Layer; by: number };

export const PROPS: Record<Kind, Prop[]> = {
  box: ["x", "y", "w", "h", "fill", "radius"],
  text: ["text", "x", "y", "size", "bold", "color"],
  button: ["text", "x", "y", "w", "h", "fill", "color", "radius"],
};

export const snap = (n: number) => Math.round(n / GRID) * GRID;
const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), Math.max(min, max));

/** Moves or resizes on the grid and keeps the layer inside the frame. */
export function place(layer: Layer, frame: Frame, to: Partial<Pick<Layer, "x" | "y" | "w" | "h">>): Layer {
  const next = { ...layer, ...to };
  const w = clamp(snap(next.w), GRID, "w" in to ? frame.w - layer.x : frame.w);
  const h = clamp(snap(next.h), GRID, "h" in to ? frame.h - layer.y : frame.h);
  return { ...next, w, h, x: clamp(snap(next.x), 0, frame.w - w), y: clamp(snap(next.y), 0, frame.h - h) };
}

/** Rounded down, so 4.49 never shows as a passing 4.5. */
export const contrast = (a: Color, b: Color) => Math.floor(contrastRatio(hexToRgb(PALETTE[a])!, hexToRgb(PALETTE[b])!) * 10) / 10;

/** A bigger letter needs a taller box, or the gap below it would lie. */
export const resizeText = (l: Layer, size: number, frame: Frame) => place({ ...l, size }, frame, { h: Math.max(l.h, Math.ceil((size * 1.25) / GRID) * GRID) });

/** What sits behind a text: the top layer below it that covers its middle. */
export function behind(layer: Layer, layers: Layer[], frame: Frame): Color {
  if (layer.kind === "button") return layer.fill;
  const [x, y] = [layer.x + layer.w / 2, layer.y + layer.h / 2];
  const under = layers.slice(0, layers.indexOf(layer)).filter((l) => l.kind !== "text" && x >= l.x && x <= l.x + l.w && y >= l.y && y <= l.y + l.h);
  return under.at(-1)?.fill ?? frame.fill;
}

/** Pairs the learner's layers with the example: given ones by id, added ones by kind, text and distance. */
export function match(layers: Layer[], target: Layer[]): Map<string, Layer> {
  const pairs = new Map<string, Layer>();
  const known = new Set(target.map((t) => t.id));
  const free = new Set(layers.filter((l) => !known.has(l.id)));
  for (const t of target) {
    const own = layers.find((l) => l.id === t.id);
    if (own) pairs.set(t.id, own);
  }
  const options = target
    .filter((t) => !pairs.has(t.id))
    .flatMap((t) => [...free].filter((l) => l.kind === t.kind).map((l) => ({ t, l, far: (same(l.text, t.text) ? 0 : 10_000) + Math.hypot(l.x - t.x, l.y - t.y) + Math.hypot(l.w - t.w, l.h - t.h) })))
    .sort((a, b) => a.far - b.far);
  for (const { t, l } of options) {
    if (pairs.has(t.id) || !free.has(l)) continue;
    pairs.set(t.id, l);
    free.delete(l);
  }
  return pairs;
}
const same = (a: string, b: string) => a.trim().replace(/\s+/g, " ").toLowerCase() === b.trim().replace(/\s+/g, " ").toLowerCase();
const edgeOf = (l: Layer, edge: Edge) => (edge === "left" ? l.x : edge === "right" ? l.x + l.w : l.x + l.w / 2);

export function problems(checks: Check[], layers: Layer[], target: Layer[], frame: Frame): Problem[] {
  const pairs = match(layers, target);
  const named = (id: string) => {
    const t = target.find((l) => l.id === id);
    if (!t) throw new Error(`Unknown layer ${id}`);
    const l = pairs.get(id);
    return { t, l: l && { ...l, name: t.name } };
  };
  const missing = (id: string): Problem => ({ kind: "missing", layer: named(id).t });
  return checks.flatMap((c): Problem[] => {
    if ("gone" in c) {
      const l = layers.find((x) => x.id === c.gone);
      return l ? [{ kind: "extra", layer: l }] : [];
    }
    if ("layer" in c) {
      const { t, l } = named(c.layer);
      if (!l) return [missing(c.layer)];
      return (c.only ?? PROPS[t.kind]).flatMap((prop): Problem[] => {
        const [got, want] = [l[prop], t[prop]];
        const ok = typeof got === "string" && prop === "text" ? same(got, want as string) : got === want;
        return ok ? [] : [{ kind: "prop", layer: l, prop, got, want }];
      });
    }
    if ("contrast" in c) {
      const { l } = named(c.contrast);
      if (!l) return [missing(c.contrast)];
      const got = contrast(l.color, behind(pairs.get(c.contrast)!, layers, frame));
      return got >= c.min ? [] : [{ kind: "contrast", layer: l, got, want: c.min }];
    }
    const ids = "gap" in c ? c.gap : "align" in c ? c.align : c.bigger;
    const lost = ids.filter((id) => !pairs.has(id));
    if (lost.length) return lost.map(missing);
    const found = ids.map((id) => named(id).l!);
    const [a, b] = found as [Layer, Layer];
    if ("gap" in c) {
      const got = b.y - (a.y + a.h);
      return got === c.px ? [] : [{ kind: "gap", a, b, got, want: c.px }];
    }
    if ("bigger" in c) return a.size >= b.size * c.by ? [] : [{ kind: "bigger", a, b, by: c.by }];
    return found.slice(1).flatMap((l): Problem[] => {
      const off = Math.abs(edgeOf(l, c.edge) - edgeOf(a, c.edge));
      return off ? [{ kind: "align", a, b: l, edge: c.edge, off }] : [];
    });
  });
}

/** The first step that still has problems. */
export function advance(steps: { check: Check[] }[], at: number, layers: Layer[], target: Layer[], frame: Frame) {
  let next = at;
  while (next < steps.length && !problems(steps[next]!.check, layers, target, frame).length) next++;
  return next;
}

export function newLayer(kind: Kind, id: string, name: string, text: string, layers: Layer[], frame: Frame): Layer {
  const base: Layer = { id, kind, name, x: 16, y: 16, w: 144, h: 48, fill: kind === "button" ? "blue" : "mist", color: kind === "button" ? "white" : "ink", size: 16, bold: kind === "button", radius: kind === "button" ? 8 : 0, text: kind === "box" ? "" : text };
  if (kind === "text") base.h = 24;
  // New layers step down the frame so they do not hide each other.
  const taken = (y: number) => layers.some((l) => l.x === base.x && l.y === y);
  while (taken(base.y) && base.y + base.h + GRID <= frame.h) base.y += GRID * 2;
  return place(base, frame, {});
}
