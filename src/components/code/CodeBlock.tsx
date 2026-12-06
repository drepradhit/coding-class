import { Children, isValidElement, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "./CopyButton";

const LANG_LABEL: Record<string, string> = { html: "HTML", css: "CSS", js: "JavaScript", javascript: "JavaScript", ts: "TypeScript", bash: "Terminal", json: "JSON", text: "Teks" };

export type CodePreProps = ComponentProps<"pre"> & { "data-code"?: string; "data-lang"?: string };

/** MDX `pre` override: Shiki-highlighted block with language pill and copy button. `actions` lets TryIt add its button. */
export function CodeBlock({ "data-code": code = "", "data-lang": lang = "text", className, style, children, actions, ...rest }: CodePreProps & { actions?: ReactNode }) {
  return (
    <figure className="my-6 overflow-hidden rounded-card border border-border bg-code-bg">
      <figcaption className="flex items-center justify-between gap-2 px-4 pt-3">
        <span className="rounded-pill bg-white/10 px-2.5 py-0.5 text-tiny text-on-dark">{LANG_LABEL[lang] ?? lang}</span>
        <span className="flex items-center gap-1">
          <CopyButton text={code} />
          {actions}
        </span>
      </figcaption>
      <pre
        {...rest}
        style={{ ...style, backgroundColor: "transparent" }}
        className={cn(className, "overflow-x-auto px-5 pt-3 pb-5 font-mono text-code")}
      >
        {children}
      </pre>
    </figure>
  );
}

/** MDX wraps fenced blocks in Fragments; collect every highlighted <pre> element inside `node`. */
export function findPres(node: ReactNode): ReactElement<CodePreProps>[] {
  return Children.toArray(node).flatMap((child) => {
    if (!isValidElement<CodePreProps & { children?: ReactNode }>(child)) return [];
    if (child.props["data-code"] !== undefined) return [child];
    return findPres(child.props.children);
  });
}
