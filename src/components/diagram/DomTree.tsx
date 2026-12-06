"use client";

import { useMemo, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { isElement, parseHtml, type TreeNode } from "@/lib/html-tree";
import { cn } from "@/lib/utils";
import { DiagramFrame } from "./DiagramFrame";

type Info = { node: TreeNode; parent: string | null; kids: string[] };

const label = (n: TreeNode) => (isElement(n) ? `<${n.tag}>` : `"${n.text.length > 22 ? `${n.text.slice(0, 21)}…` : n.text}"`);

/** MDX: <DomTree html={`<body><h1>Hi</h1></body>`} /> — the snippet drawn as a family tree; click a node to see its parent, children and siblings. */
export function DomTree({ html }: { html: string }) {
  const m = useMessages().diagram.tree;
  const { roots, map } = useMemo(() => {
    const map = new Map<string, Info>();
    const walk = (nodes: TreeNode[], parent: string | null): string[] =>
      nodes.map((node, i) => {
        const id = parent === null ? `${i}` : `${parent}.${i}`;
        const info: Info = { node, parent, kids: [] };
        map.set(id, info);
        if (isElement(node)) info.kids = walk(node.children, id);
        return id;
      });
    return { roots: walk(parseHtml(html), null), map };
  }, [html]);
  const [sel, setSel] = useState(roots[0] ?? "");
  const cur = map.get(sel);
  const parent = cur?.parent ?? null;
  const siblings = (parent === null ? roots : map.get(parent)!.kids).filter((id) => id !== sel);

  const path: string[] = [];
  for (let id: string | null = sel; id !== null; id = map.get(id)?.parent ?? null) path.unshift(label(map.get(id)!.node));

  const role = (id: string) =>
    id === sel ? "bg-sun-400" : id === parent ? "bg-sky-50" : cur?.kids.includes(id) ? "bg-teal-50" : siblings.includes(id) ? "bg-coral-50" : "bg-surface";

  const draw = (ids: string[]) => (
    <ul className="m-0 list-none p-0">
      {ids.map((id) => {
        const { node, kids } = map.get(id)!;
        return (
          <li key={id} className="relative mt-2 pl-6 before:absolute before:top-0 before:left-2 before:h-full before:border-l-2 before:border-dashed before:border-border-strong last:before:h-5 after:absolute after:top-5 after:left-2 after:w-3 after:border-t-2 after:border-dashed after:border-border-strong">
            <button
              type="button"
              aria-pressed={id === sel}
              onClick={() => setSel(id)}
              className={cn(
                "cursor-pointer border-[3px] px-2 py-1 text-left font-mono text-small",
                isElement(node) ? "border-ink font-bold" : "border-dashed border-border-strong italic",
                role(id),
              )}
            >
              {label(node)}
              {isElement(node) && node.attrs.length > 0 && <span className="ml-1 font-normal text-secondary">{node.attrs.map(([k, v]) => (v ? `${k}="${v}"` : k)).join(" ")}</span>}
            </button>
            {kids.length > 0 && draw(kids)}
          </li>
        );
      })}
    </ul>
  );

  const names = (ids: string[]) => (ids.length ? ids.map((id) => label(map.get(id)!.node)).join(", ") : m.none);

  return (
    <DiagramFrame label={m.label} hint={m.hint}>
      <div className="grid gap-4 md:grid-cols-[1fr_16rem]">
        <div className="-ml-4 overflow-x-auto pb-2">{draw(roots)}</div>
        <dl aria-live="polite" className="m-0 flex flex-col gap-2 self-start text-small">
          <div className="pixel bg-sun-400 px-3 py-2">
            <dt className="font-pixel">{m.path}</dt>
            <dd className="m-0 font-mono break-words">{path.join(" › ")}</dd>
          </div>
          <div className="pixel bg-sky-50 px-3 py-2">
            <dt className="font-pixel">{m.parent}</dt>
            <dd className="m-0 font-mono">{parent === null ? m.root : label(map.get(parent)!.node)}</dd>
          </div>
          <div className="pixel bg-teal-50 px-3 py-2">
            <dt className="font-pixel">{m.children}</dt>
            <dd className="m-0 font-mono break-words">{names(cur?.kids ?? [])}</dd>
          </div>
          <div className="pixel bg-coral-50 px-3 py-2">
            <dt className="font-pixel">{m.siblings}</dt>
            <dd className="m-0 font-mono break-words">{names(siblings)}</dd>
          </div>
        </dl>
      </div>
    </DiagramFrame>
  );
}
