import { expect, test, type Page } from "@playwright/test";
import { PROPS, RADII, SIZES, type Layer, type Prop } from "../../src/lib/canvas/engine";
import { id as m } from "../../src/lib/i18n/id";
import { uiux } from "../../content/exercises/uiux";

test.use({ reducedMotion: "reduce" });
const phone = () => test.info().project.name === "mobile";
const lab = (id: string) => {
  const e = uiux.find((x) => x.id === id)!;
  if (e.type !== "canvas") throw new Error(`${id} is not a canvas`);
  return e;
};
async function open(page: Page, id: string) {
  await page.goto(`/latihan/${id}`);
  await page.getByRole("button", { name: m.canvas.open }).click();
  const title = m.canvas.title(lab(id).title);
  return page.getByRole(phone() ? "dialog" : "region", { name: title, exact: true });
}
type Panel = Awaited<ReturnType<typeof open>>;
/** Sets one property with the controls a learner has. */
async function set(panel: Panel, prop: Prop, layer: Layer) {
  const label = m.canvas.props[prop];
  if (prop === "text") return panel.getByRole("textbox").fill(layer.text);
  if (prop === "bold") return panel.getByLabel(m.canvas.boldOn, { exact: true }).setChecked(layer.bold);
  const group = panel.getByRole("group", { name: label, exact: true });
  if (prop === "fill" || prop === "color") return group.getByRole("button", { name: m.canvas.colors[layer[prop]], exact: true }).click();
  const now = Number(await group.locator("output").textContent());
  const steps = prop === "size" ? SIZES.indexOf(layer.size) - SIZES.indexOf(now) : prop === "radius" ? RADII.indexOf(layer.radius) - RADII.indexOf(now) : (layer[prop] - now) / 8;
  const button = group.getByRole("button", { name: steps < 0 ? m.canvas.less(label) : m.canvas.more(label) });
  for (let i = 0; i < Math.abs(steps); i++) await button.click();
}

test("an empty canvas becomes the wireframe, one element at a time", async ({ page }) => {
  const e = lab("uiux-wireframe-04");
  const panel = await open(page, e.id);
  await panel.getByRole("button", { name: m.canvas.check, exact: true }).first().click();
  await expect(panel.getByText("Tempat foto belum ada", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  for (const l of e.target as Layer[]) {
    await panel.getByRole("toolbar").getByRole("button", { name: m.canvas.add[l.kind], exact: true }).click();
    // Place goes first, so a wide element is not stopped by the edge.
    for (const prop of new Set<Prop>(["x", "y", ...PROPS[l.kind]])) await set(panel, prop, l);
  }
  await panel.getByRole("button", { name: m.canvas.check, exact: true }).first().click();
  await expect(panel.getByText(m.lab.done).first()).toBeVisible();
  await panel.getByLabel(m.canvas.close, { exact: true }).click();
  await expect(panel).toHaveCount(0);
});

test("dragging moves an element, undo puts it back, and a reload keeps the work", async ({ page }) => {
  const e = lab("uiux-apa-04");
  const panel = await open(page, e.id);
  const title = panel.locator('[data-layer="judul"]');
  const x = panel.getByRole("group", { name: m.canvas.props.x, exact: true }).locator("output");
  // hover() waits until the panel has settled, so the measured place is the final one.
  await title.hover({ position: { x: 20, y: 10 } });
  const from = (await title.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(from.x - 5, from.y + 10, { steps: 5 });
  await page.mouse.up();
  await expect(x).not.toHaveText("56");
  await panel.getByRole("button", { name: m.canvas.undo }).click();
  await expect(x).toHaveText("56");
  await title.focus();
  for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowLeft");
  await expect(x).toHaveText("16");
  await panel.getByRole("button", { name: m.canvas.check, exact: true }).first().click();
  await expect(panel.getByText(m.canvas.stepPassed(1))).toBeVisible();
  await page.reload();
  const again = await open(page, e.id);
  await expect(again.getByText(m.lab.step(2, e.steps.length))).toBeVisible();
});

test("the example is always one tap away", async ({ page }) => {
  const panel = await open(page, "uiux-form-04");
  if (phone()) await panel.getByLabel(m.canvas.peek).check();
  await panel.getByRole("button", { name: "Contoh: Kolom isian" }).click({ position: { x: 6, y: 6 } });
  await expect(panel.getByText("tinggi 56px")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
