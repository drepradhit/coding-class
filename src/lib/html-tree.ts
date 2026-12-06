export type ElementNode = { tag: string; attrs: [string, string][]; children: TreeNode[] };
export type TreeNode = ElementNode | { text: string };

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const TOKEN = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/([a-z][a-z0-9-]*)\s*>|<([a-z][a-z0-9-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/gi;
const ATTR = /([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

export const isElement = (n: TreeNode): n is ElementNode => "tag" in n;

/**
 * Small HTML parser for lesson diagrams: elements, attributes and text; comments and doctype are dropped.
 * shortcut: no entity decoding or implied tags (an unclosed <p> just nests), fine for hand-written snippets.
 */
export function parseHtml(src: string): TreeNode[] {
  const root: ElementNode = { tag: "#root", attrs: [], children: [] };
  const stack = [root];
  for (const m of src.matchAll(TOKEN)) {
    const top = stack[stack.length - 1];
    if (m[1]) {
      const tag = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) {
          stack.length = i;
          break;
        }
      }
    } else if (m[2]) {
      const el: ElementNode = { tag: m[2].toLowerCase(), attrs: [...m[3].matchAll(ATTR)].map((a) => [a[1], a[2] ?? a[3] ?? a[4] ?? ""]), children: [] };
      top.children.push(el);
      if (!VOID.has(el.tag) && !m[4]) stack.push(el);
    } else if (m[5]?.trim()) {
      top.children.push({ text: m[5].trim().replace(/\s+/g, " ") });
    }
  }
  return root.children;
}
