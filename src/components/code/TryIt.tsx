import type { ReactNode } from "react";
import type { Files } from "@/lib/runners/types";
import { findPres } from "./CodeBlock";
import { TryItClient } from "./TryItClient";

type TryItProps = { children?: ReactNode; files?: Record<string, string>; runner?: "html" | "js" };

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
  const pre = findPres(children)[0] ?? null;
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
