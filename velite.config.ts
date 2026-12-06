import rehypeShiki from "@shikijs/rehype";
import rehypeSlug from "rehype-slug";
import { defineCollection, defineConfig, s } from "velite";
import type { ShikiTransformer } from "shiki";
import { codeTheme } from "./src/lib/shiki-theme";

// Raw source + language on <pre> so Copy and TryIt work with plain text.
const keepSource: ShikiTransformer = {
  pre(node) {
    node.properties["data-code"] = this.source;
    node.properties["data-lang"] = this.options.lang;
  },
};

// "foo.en" is the English version of "foo"; files without a suffix are Indonesian (the source).
const splitLocale = (name: string) =>
  name.endsWith(".en")
    ? { name: name.slice(0, -3), locale: "en" as const }
    : { name, locale: "id" as const };

// "lessons/html/01-pengenalan/02-struktur-dokumen" -> ordering numbers are kept for sorting, dropped from URLs.
function lessonPath(path: string) {
  const [, track, moduleDir, rawFile] = path.split("/");
  const { name: file, locale } = splitLocale(rawFile!);
  const strip = (s: string) => s.replace(/^\d+-/, "");
  return {
    trackSlug: track!,
    moduleSlug: strip(moduleDir!),
    moduleOrder: Number.parseInt(moduleDir!, 10),
    slug: `${strip(moduleDir!)}/${strip(file)}`,
    locale,
  };
}

const tracks = defineCollection({
  name: "Track",
  pattern: "tracks/*.mdx",
  schema: s
    .object({
      // Not s.slug(): the English file of a track shares its slug.
      slug: s.string(),
      path: s.path(),
      title: s.string(),
      description: s.string(),
      color: s.enum([
        "blue",
        "cream",
        "pink",
        "purple",
        "mint",
        "peach",
        "cyan",
      ]),
      accent: s.string().regex(/^#[0-9A-Fa-f]{6}$/),
      icon: s.string(),
      level: s.enum(["pemula", "menengah", "lanjut"]),
      order: s.number(),
      phase: s.number().int().min(1).max(3),
      runner: s.enum(["html", "js", "python", "sql", "react", "php", "static"]),
      prerequisites: s.array(s.string()).default([]),
      body: s.mdx(),
    })
    .transform(({ path, ...data }) => ({
      ...data,
      locale: splitLocale(path).locale,
    })),
});

const lessons = defineCollection({
  name: "Lesson",
  pattern: "lessons/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(80),
      description: s.string().max(200),
      track: s.string(),
      module: s.string(),
      order: s.number().int(),
      duration: s.number().int().positive(),
      level: s.enum(["pemula", "menengah", "lanjut"]),
      exercises: s.array(s.string()).default([]),
      tags: s.array(s.string()).default([]),
      updatedAt: s.isodate(),
      path: s.path(),
      toc: s.toc({ maxDepth: 3 }),
      metadata: s.metadata(),
      raw: s.raw(),
      body: s.mdx(),
    })
    // First fenced block becomes the dashboard card's code preview; raw itself isn't shipped.
    .transform(({ raw, ...data }) => ({
      ...data,
      ...lessonPath(data.path),
      codeSample: /```[\w-]*\n([\s\S]*?)```/.exec(raw)?.[1]?.trim() ?? "",
    })),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { tracks, lessons },
  mdx: {
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeShiki,
        {
          theme: codeTheme,
          transformers: [keepSource],
        },
      ],
    ],
  },
});
