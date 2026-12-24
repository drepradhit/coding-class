import rehypeShiki from "@shikijs/rehype";
import rehypeSlug from "rehype-slug";
import { defineCollection, defineConfig, s } from "velite";
import type { ShikiTransformer } from "shiki";
import { codeTheme } from "./src/lib/shiki-theme";

const keepSource: ShikiTransformer = {
  pre(node) {
    node.properties["data-code"] = this.source;
    node.properties["data-lang"] = this.options.lang;
  },
};

type Node = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: Node[] };
const find = (node: Node, tag: string): Node[] => (node.children ?? []).flatMap((c) => (c.tagName === tag ? [c] : find(c, tag)));
const text = (node: Node): string => node.value ?? (node.children ?? []).map(text).join("");

/** Wide tables turn into cards on a phone, where every cell carries its own column name. Small ones still fit as they are. */
const stackWideTables = () => (tree: Node) => {
  for (const table of find(tree, "table")) {
    const names = find(table, "th").map(text);
    const rows = find(table, "tr").map((row) => find(row, "td"));
    const width = names.reduce((sum, name, i) => sum + Math.max(name.length, ...rows.map((r) => (r[i] ? text(r[i]).length : 0))), 0);
    if (names.length < 3 || names.length > 4 || width <= 45) continue;
    table.properties = { ...table.properties, className: ["stack"] };
    for (const row of rows) row.forEach((cell, i) => (cell.properties = { ...cell.properties, "data-label": names[i] }));
  }
};

/** Velite starts every file at once. Compile a few at a time, or Node runs out of memory. */
const mdxBody = () => {
  const schema = s.mdx();
  const parse = schema._parse.bind(schema);
  const waiting: (() => void)[] = [];
  let free = 8;
  schema._parse = async (input) => {
    if (free > 0) free--;
    else await new Promise<void>((resolve) => waiting.push(resolve));
    try {
      return await parse(input);
    } finally {
      const next = waiting.shift();
      if (next) next();
      else free++;
    }
  };
  return schema;
};

const splitLocale = (name: string) =>
  name.endsWith(".en")
    ? { name: name.slice(0, -3), locale: "en" as const }
    : { name, locale: "id" as const };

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
      slug: s.string(),
      path: s.path(),
      title: s.string(),
      description: s.string(),
      level: s.enum(["pemula", "menengah", "lanjut"]),
      runner: s.enum(["html", "js", "python", "sql", "react", "php", "static"]),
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
      raw: s.raw(),
      body: mdxBody(),
    })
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
      stackWideTables,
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
