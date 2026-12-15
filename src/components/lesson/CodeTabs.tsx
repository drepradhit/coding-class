import type { ReactNode } from "react";
import { findPres } from "@/components/code/CodeBlock";
import { CodeTabsClient } from "./CodeTabsClient";

const LABEL: Record<string, string> = { js: "JavaScript", javascript: "JavaScript", python: "Python", php: "PHP", ts: "TypeScript", html: "HTML", css: "CSS", sql: "SQL" };

export function CodeTabs({ children }: { children: ReactNode }) {
  const blocks = findPres(children);
  const labels = blocks.map((b, i) => LABEL[b.props["data-lang"] ?? ""] ?? b.props["data-lang"] ?? `Kode ${i + 1}`);
  return <CodeTabsClient labels={labels} blocks={blocks} />;
}
