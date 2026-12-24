import { advance, behind, contrast, match, newLayer, place, problems, resizeText, type Layer } from "@/lib/canvas/engine";

const frame = { w: 320, h: 480, fill: "white" } as const;
const layer = (id: string, more: Partial<Layer> = {}): Layer => ({ id, kind: "box", name: id, x: 16, y: 16, w: 80, h: 40, fill: "mist", color: "ink", size: 16, bold: false, radius: 0, text: "", ...more });
const title = layer("title", { kind: "text", text: "Kue Cokelat", h: 32, size: 24 });
const buy = layer("buy", { kind: "button", text: "Beli", y: 72 });

test("moves and resizes on the 8px grid and stays inside the frame", () => {
  expect(place(buy, frame, { x: 21, y: 75 })).toMatchObject({ x: 24, y: 72 });
  expect(place(buy, frame, { x: -50, y: 900 })).toMatchObject({ x: 0, y: 440 });
  expect(place(buy, frame, { w: 900 })).toMatchObject({ x: 16, w: 304 });
  expect(place(buy, frame, { w: 0, h: 3 })).toMatchObject({ w: 8, h: 8 });
});

test("a bigger letter grows its box, a smaller one keeps it", () => {
  expect(resizeText({ ...title, h: 24, size: 16 }, 32, frame).h).toBe(40);
  expect(resizeText(title, 12, frame).h).toBe(32);
});

test("names the gap that is there and the gap that should be", () => {
  const near = { ...buy, y: 56 };
  expect(problems([{ gap: ["title", "buy"], px: 24 }], [title, near], [title, buy], frame)).toMatchObject([{ kind: "gap", got: 8, want: 24 }]);
  expect(problems([{ gap: ["title", "buy"], px: 24 }], [title, buy], [title, buy], frame)).toEqual([]);
});

test("finds added layers by kind and text, not by their id", () => {
  const added = [layer("new-1", { kind: "button", text: "Batal", y: 72 }), layer("new-2", { kind: "button", text: " beli ", y: 200 })];
  expect(match([title, ...added], [title, buy]).get("buy")?.id).toBe("new-2");
  expect(problems([{ layer: "buy", only: ["text", "y"] }], [title, ...added], [title, buy], frame)).toMatchObject([{ prop: "y", got: 200, want: 72, layer: { name: "buy" } }]);
});

test("one layer never stands in for two", () => {
  const two = [buy, { ...buy, id: "more", y: 128 }];
  expect(problems([{ layer: "buy" }, { layer: "more" }], [layer("new-1", { ...buy, id: "new-1" })], two, frame)).toMatchObject([{ kind: "missing", layer: { id: "more" } }]);
});

test("reports a missing layer once per rule and a layer that should be gone", () => {
  expect(problems([{ align: ["title", "buy"], edge: "left" }], [title], [title, buy], frame)).toMatchObject([{ kind: "missing" }]);
  expect(problems([{ gone: "old" }], [layer("old")], [title], frame)).toMatchObject([{ kind: "extra" }]);
});

test("checks the edge that was asked for", () => {
  const wide = { ...buy, w: 160 };
  expect(problems([{ align: ["title", "buy"], edge: "left" }], [title, wide], [title, wide], frame)).toEqual([]);
  expect(problems([{ align: ["title", "buy"], edge: "right" }], [title, wide], [title, wide], frame)).toMatchObject([{ kind: "align", off: 80 }]);
});

test("measures contrast against what is behind the text", () => {
  const card = layer("card", { x: 0, y: 0, w: 320, h: 200, fill: "ink" });
  expect(contrast("ink", "white")).toBeGreaterThan(15);
  expect(contrast("silver", "white")).toBeLessThan(4.5);
  expect(behind(title, [card, title], frame)).toBe("ink");
  expect(behind(title, [title, card], frame)).toBe("white");
  expect(problems([{ contrast: "title", min: 4.5 }], [card, title], [card, title], frame)).toMatchObject([{ kind: "contrast", got: 1 }]);
});

test("passes several finished steps at once but stops at the first open one", () => {
  const steps = [{ check: [{ layer: "title" }] }, { check: [{ layer: "buy" }] }, { check: [{ gone: "title" }] }];
  expect(advance(steps, 0, [title, buy], [title, buy], frame)).toBe(2);
});

test("new layers do not land on top of each other", () => {
  const one = newLayer("text", "new-1", "Teks 1", "Teks", [], frame);
  expect(newLayer("text", "new-2", "Teks 2", "Teks", [one], frame).y).not.toBe(one.y);
});
