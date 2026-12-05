import { checkContent } from "@/lib/content-check";

const track = { slug: "html" };
const lesson = (over = {}) => ({
  track: "html",
  trackSlug: "html",
  slug: "pengenalan/apa-itu-html",
  path: "lessons/html/01-pengenalan/01-apa-itu-html",
  exercises: [] as string[],
  body: 'n(a,{href:"/belajar/html/pengenalan/apa-itu-html"})',
  ...over,
});

test("valid content has no errors", () => {
  expect(checkContent({ tracks: [track], lessons: [lesson()], exerciseIds: new Set() })).toEqual([]);
});

test("reports unknown track, missing exercise, duplicate slug and broken internal link", () => {
  const errors = checkContent({
    tracks: [track],
    lessons: [
      lesson({ track: "css" }),
      lesson({ exercises: ["html-x-01"], body: 'n(a,{href:"/belajar/html/tidak/ada"})' }),
    ],
    exerciseIds: new Set(),
  });
  expect(errors.join("\n")).toMatch(/track "css" tidak cocok/);
  expect(errors.join("\n")).toMatch(/latihan "html-x-01" tidak ditemukan/);
  expect(errors.join("\n")).toMatch(/slug duplikat/);
  expect(errors.join("\n")).toMatch(/link rusak "\/belajar\/html\/tidak\/ada"/);
});
