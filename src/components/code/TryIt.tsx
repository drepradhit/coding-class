import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import type { Files } from "@/lib/runners/types";
import type { CodePreProps } from "./CodeBlock";
import { TryItClient } from "./TryItClient";

type TryItProps = { children?: ReactNode; files?: Record<string, string>; runner?: "html" | "js" };

// MDX hands over the fenced block wrapped in a Fragment; find the highlighted <pre> inside.
function findPre(node: ReactNode): ReactElement<CodePreProps> | null {
  for (const child of Children.toArray(node)) {
    if (!isValidElement<CodePreProps & { children?: ReactNode }>(child)) continue;
    if (child.props["data-code"] !== undefined) return child;
    const inner = findPre(child.props.children);
    if (inner) return inner;
  }
  return null;
}

const FILE_KIND: Record<string, keyof Files> = { "index.html": "html", "style.css": "css", "script.js": "js" };

/**
 * MDX: wraps one fenced block (```html / ```css / ```js) or takes `files`.
 * Renders the highlighted block on the server; the editor only loads after "Coba Sendiri".
 */
export function TryIt({ children, files, runner }: TryItProps) {
  if (files) {
    const initial: Files = {};
    for (const [name, code] of Object.entries(files)) {
      const kind = FILE_KIND[name] ?? (name.split(".").pop() as keyof Files);
      initial[kind] = code;
    }
    initial.html ??= "";
    const preview = Object.entries(files).map(([n, c]) => `<!-- ${n} -->\n${c}`).join("\n\n");
    return <TryItClient initial={initial} lang="html" runner={runner ?? "html"} preview={preview} />;
  }
  const pre = findPre(children);
  const code = pre?.props["data-code"] ?? "";
  const lang = pre?.props["data-lang"] ?? "html";
  const kind: keyof Files = lang === "css" ? "css" : lang === "js" || lang === "javascript" ? "js" : "html";
  const resolved = runner ?? (kind === "js" ? "js" : "html");
  const initial: Files = resolved === "js" ? { js: code } : { html: kind === "html" ? code : "", [kind]: code };
  return (
    <TryItClient initial={initial} lang={lang} runner={resolved} preview={code}>
      {pre?.props.children}
    </TryItClient>
  );
}
