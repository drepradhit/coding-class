import * as runtime from "react/jsx-runtime";
import type { ComponentType } from "react";
import { mdxComponents } from "./mdx-components";

type MDXModule = { default: ComponentType<{ components: typeof mdxComponents }> };

// Velite emits MDX as a function body; evaluating it at build time is how its Next.js guide renders content.
const compiled = new Map<string, MDXModule["default"]>();
function getComponent(code: string) {
  let c = compiled.get(code);
  if (!c) {
    c = (new Function(code)({ ...runtime }) as MDXModule).default;
    compiled.set(code, c);
  }
  return c;
}

export function MDXContent({ code }: { code: string }) {
  const Content = getComponent(code);
  return (
    <div className="lesson-prose">
      {/* Cached per code string, so the component identity is stable across renders. */}
      {/* eslint-disable-next-line react-hooks/static-components */}
      <Content components={mdxComponents} />
    </div>
  );
}
