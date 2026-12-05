// Runs after `velite` (see package.json). Exits non-zero when content is invalid.
import { readFileSync } from "node:fs";
import { checkContent } from "../src/lib/content-check";

const read = (f: string) => JSON.parse(readFileSync(new URL(`../.velite/${f}`, import.meta.url), "utf8"));

const errors = checkContent({ tracks: read("tracks.json"), lessons: read("lessons.json"), exerciseIds: new Set() });

if (errors.length) {
  console.error(`content:check gagal (${errors.length} masalah):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("content:check lulus");
