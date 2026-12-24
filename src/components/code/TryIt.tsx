import type { ReactNode } from "react";
import type { Files, RunnerId } from "@/lib/runners/types";
import { findPres } from "./CodeBlock";
import { TryItClient } from "./TryItClient";

type TryItProps = { children?: ReactNode; files?: Record<string, string>; runner?: RunnerId; /** Answers for `input()`, split by `|`. */ input?: string };

const FILE_KIND: Record<string, keyof Files> = { "index.html": "html", "style.css": "css", "script.js": "js" };
const KIND: Record<string, keyof Files> = { css: "css", js: "js", jsx: "jsx", javascript: "js", py: "py", python: "py", sql: "sql" };

export function TryIt({ children, files, runner, input }: TryItProps) {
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
  const resolved: RunnerId = runner ?? (kind === "js" ? "js" : kind === "jsx" ? "react" : kind === "py" ? "python" : kind === "sql" ? "sql" : "html");
  const initial: Files = resolved === "html" ? { html: kind === "html" ? code : "", [kind]: code } : { [kind]: code };
  return (
    <TryItClient initial={initial} lang={lang} runner={resolved} preview={code} answers={input?.replaceAll("|", "\n")}>
      {pre?.props.children}
    </TryItClient>
  );
}
