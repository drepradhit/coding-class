import type { ReactNode } from "react";
import type { Files, RunnerId } from "@/lib/runners/types";
import { findPres } from "./CodeBlock";
import { TryItClient } from "./TryItClient";

type TryItProps = { children?: ReactNode; files?: Record<string, string>; runner?: RunnerId };

const FILE_KIND: Record<string, keyof Files> = { "index.html": "html", "style.css": "css", "script.js": "js" };
const KIND: Record<string, keyof Files> = { css: "css", js: "js", javascript: "js", py: "py", python: "py", sql: "sql" };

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
  const kind: keyof Files = KIND[lang] ?? "html";
  const resolved: RunnerId = runner ?? (kind === "js" ? "js" : kind === "py" ? "python" : kind === "sql" ? "sql" : "html");
  const initial: Files = resolved === "html" ? { html: kind === "html" ? code : "", [kind]: code } : { [kind]: code };
  return (
    <TryItClient initial={initial} lang={lang} runner={resolved} preview={code}>
      {pre?.props.children}
    </TryItClient>
  );
}
