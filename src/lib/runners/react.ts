import type { toJs } from "estree-util-to-js";
import { id } from "../i18n/id";
import { fill } from "../i18n/locale";

type Program = Extract<Parameters<typeof toJs>[0], { type: "Program" }>;
type Statement = Program["body"][number];
type ImportDeclaration = Extract<Statement, { type: "ImportDeclaration" }>;
export type ReactText = typeof id.react;
const GLOBALS: Record<string, string> = { react: "React", "react-dom": "ReactDOM" };

/** `import { useState } from "react"` becomes `const { useState } = React`. */
function fromGlobals(node: ImportDeclaration, text: ReactText): Statement[] {
  const from = String(node.source.value);
  if (from.endsWith(".css")) return [];
  const name = GLOBALS[from];
  if (!name) throw new Error(fill(text.oneFile, from));
  const init = { type: "Identifier" as const, name };
  return node.specifiers.map((s) => ({
    type: "VariableDeclaration",
    kind: "const",
    declarations: [
      {
        type: "VariableDeclarator",
        init,
        id:
          s.type === "ImportSpecifier"
            ? { type: "ObjectPattern", properties: [{ type: "Property", kind: "init", method: false, shorthand: false, computed: false, key: s.imported, value: s.local }] }
            : s.local,
      },
    ],
  }));
}

/** Turns one App.jsx into a script for a page that has loaded /react.js, and shows its component like main.jsx does. */
export async function compileReact(code: string, text: ReactText = id.react): Promise<string> {
  const [{ Parser }, { default: jsx }, { buildJsx }, { toJs }] = await Promise.all([import("acorn"), import("acorn-jsx"), import("estree-util-build-jsx"), import("estree-util-to-js")]);
  let tree: Program;
  try {
    tree = Parser.extend(jsx()).parse(code, { ecmaVersion: "latest", sourceType: "module" }) as unknown as Program;
  } catch (e) {
    const { message, loc } = e as Error & { loc: { line: number } };
    throw new Error(fill(text.syntax, loc.line, message.replace(/ \(\d+:\d+\)$/, "")));
  }
  buildJsx(tree, { runtime: "classic" });
  let root = "";
  const body: Statement[] = [];
  for (const node of tree.body) {
    if (node.type === "ImportDeclaration") body.unshift(...fromGlobals(node, text));
    else if (node.type === "ExportNamedDeclaration" && node.declaration) body.push(node.declaration);
    else if (node.type === "ExportDefaultDeclaration") {
      const d = node.declaration;
      if (d.type === "Identifier") root = d.name;
      else if ((d.type === "FunctionDeclaration" || d.type === "ClassDeclaration") && d.id) {
        root = d.id.name;
        body.push(d as Statement);
      }
    } else body.push(node);
  }
  if (!root) throw new Error(text.noExport);
  const { value } = toJs({ ...tree, body });
  return `(function () { "use strict";\n${value}\nReactDOM.createRoot(document.getElementById("root")).render(React.createElement(React.StrictMode, null, React.createElement(${root})));\n})();`;
}

export const REACT_PAGE = '<div id="root"></div><script src="/react.js"></script>';
export const REACT_CSS = "body { margin: 16px; font: 16px/1.5 system-ui, sans-serif; } button, input, select { font: inherit; }\n";
