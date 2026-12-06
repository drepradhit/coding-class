import { describe, expect, it } from "vitest";
import { nextOnRoad, ROADMAPS, route } from "@/lib/roadmaps";
import { TRACKS } from "@/lib/tracks";

describe("roadmaps", () => {
  it("only point at courses that exist", () => {
    const tracks = ROADMAPS.flatMap((r) => [...r.start, ...r.finish, ...r.optional, ...(r.choice?.branches.flatMap((b) => b.stops) ?? [])]).map((s) => s.track);
    expect(tracks.filter((t) => !(t in TRACKS))).toEqual([]);
  });
  it("build the road for a branch without repeating a course", () => {
    const full = ROADMAPS.find((r) => r.slug === "fullstack")!;
    expect(route(full, "laravel").map((s) => s.track)).toEqual(["mulai-ngoding", "html", "css", "javascript", "git", "sql", "php", "laravel"]);
    const fe = ROADMAPS.find((r) => r.slug === "frontend")!;
    expect(new Set(route(fe, "desain").map((s) => s.track)).size).toBe(route(fe, "desain").length);
  });
  it("find the next course on a road you started", () => {
    expect(nextOnRoad({}, "html")).toBeNull();
    expect(nextOnRoad({ frontend: "react" }, "html")).toMatchObject({ slug: "frontend", next: "css" });
    expect(nextOnRoad({ fullstack: "laravel" }, "php")).toMatchObject({ slug: "fullstack", next: "laravel" });
    expect(nextOnRoad({ fullstack: "laravel" }, "laravel")).toMatchObject({ slug: "fullstack", next: undefined });
    expect(nextOnRoad({ "data-analyst": "main" }, "rust")).toBeNull();
  });
});
