import * as runtime from "react/jsx-runtime";
import { createElement, type ComponentType } from "react";
import { mdxComponents } from "./mdx-components";

type MDXModule = { default: ComponentType<{ components: typeof mdxComponents }> };

const compiled = new Map<string, MDXModule["default"]>();
function getComponent(code: string) {
  const cached = compiled.get(code);
  if (cached) return cached;

  const { default: Content } = new Function(code)({ ...runtime }) as MDXModule;
  compiled.set(code, Content);
  return Content;
}

export function MDXContent({ code }: { code: string }) {
  const lesson = createElement(getComponent(code), { components: mdxComponents });
  return <div className="lesson-prose">{lesson}</div>;
}
