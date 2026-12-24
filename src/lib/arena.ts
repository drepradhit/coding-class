import type { Files } from "@/lib/runners/types";

type ShopText = { title: string; lead: string; menu: readonly string[] };

export function arenaStart({ title, lead, menu }: ShopText): Files {
  return {
    html: `<h1>${title}</h1>\n<p>${lead}</p>\n\n<ul>\n${menu.map((item) => `  <li>${item}</li>`).join("\n")}\n</ul>`,
    css: "h1 {\n  color: #c4452d;\n}\n\nbody {\n  font-family: system-ui, sans-serif;\n  padding: 12px 24px;\n  background: #fff4cf;\n}\n\nli {\n  margin: 10px 0;\n  padding: 12px 16px;\n  list-style: none;\n  background: white;\n  border: 2px solid #1f2040;\n}\n\nul {\n  padding: 0;\n}",
  };
}

const heading = (html = "") => html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.trim() ?? "";
const dishes = (html = "") => [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].filter((m) => m[1]!.trim()).length;
const headingColor = (css = "") => css.match(/(?:^|\})\s*h1\s*\{[^}]*?(?<![-\w])color\s*:\s*([^;}]+)/i)?.[1]?.trim().toLowerCase() ?? "";

/** Which of the three missions the code has finished: new heading, new heading color, one more dish. */
export function arenaMissions(files: Files, start: Files, isColor: (value: string) => boolean): [boolean, boolean, boolean] {
  const title = heading(files.html);
  const color = headingColor(files.css);
  return [title !== "" && title !== heading(start.html), color !== headingColor(start.css) && isColor(color), dishes(files.html) > dishes(start.html)];
}
