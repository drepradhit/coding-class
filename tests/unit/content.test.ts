import { groupModules, neighbors } from "@/lib/content-utils";

const l = (moduleOrder: number, order: number, slug: string, module = `M${moduleOrder}`) => ({
  moduleOrder,
  order,
  slug,
  module,
  moduleSlug: slug.split("/")[0]!,
});

const lessons = [l(2, 1, "b/satu"), l(1, 2, "a/dua"), l(1, 1, "a/satu"), l(2, 2, "b/dua")];

test("groupModules sorts modules and lessons by order", () => {
  const mods = groupModules(lessons);
  expect(mods.map((m) => m.title)).toEqual(["M1", "M2"]);
  expect(mods[0]!.lessons.map((x) => x.slug)).toEqual(["a/satu", "a/dua"]);
});

test("neighbors crosses module boundaries and stops at the ends", () => {
  expect(neighbors(lessons, "a/dua").next?.slug).toBe("b/satu");
  expect(neighbors(lessons, "b/satu").prev?.slug).toBe("a/dua");
  expect(neighbors(lessons, "a/satu").prev).toBeNull();
  expect(neighbors(lessons, "b/dua").next).toBeNull();
  expect(neighbors(lessons, "tidak/ada")).toEqual({ prev: null, next: null });
});
