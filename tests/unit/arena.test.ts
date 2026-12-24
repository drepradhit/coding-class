import { arenaMissions, arenaStart } from "@/lib/arena";

const start = arenaStart({ title: "Warung", lead: "Buka", menu: ["Nasi", "Teh"] });
const isColor = (v: string) => ["blue", "#00f"].includes(v);
const check = (html = start.html!, css = start.css!) => arenaMissions({ html, css }, start, isColor);

test("nothing is done at the start", () => expect(check()).toEqual([false, false, false]));

test("each mission is seen on its own", () => {
  expect(check(start.html!.replace("Warung", "Kedai"))).toEqual([true, false, false]);
  expect(check(undefined, start.css!.replace("#c4452d", "Blue"))).toEqual([false, true, false]);
  expect(check(start.html!.replace("</ul>", "<li>Soto</li></ul>"))).toEqual([false, false, true]);
});

test("half-typed code does not count", () => {
  expect(check(start.html!.replace("Warung", " "))).toEqual([false, false, false]);
  expect(check(start.html!.replace("</h1>", ""))).toEqual([false, false, false]);
  expect(check(undefined, start.css!.replace("#c4452d", "bl"))).toEqual([false, false, false]);
  expect(check(undefined, start.css!.replace("color: #c4452d", "background-color: blue"))).toEqual([false, false, false]);
  expect(check(start.html!.replace("</ul>", "<li></li></ul>"))).toEqual([false, false, false]);
});
