"use client";

import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { DiagramFrame } from "./DiagramFrame";

type Kind = "open" | "close" | "name" | "value" | "content" | "void";
type Part = { text: string; kind?: Kind };

const TINT: Record<Kind, string> = {
  open: "bg-sky-50",
  close: "bg-sky-50",
  void: "bg-sky-50",
  name: "bg-coral-50",
  value: "bg-sun-50",
  content: "bg-teal-50",
};

const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;

/** Splits one element like <a href="x">Hi</a> into labelled parts. */
export function splitTag(code: string): Part[] {
  const m = /^<([a-z][a-z0-9-]*)([^>]*?)(\s*\/?)>([\s\S]*?)(<\/\1>)?$/i.exec(code.trim());
  if (!m) return [{ text: code }];
  const isVoid = VOID.test(m[1]);
  const tagKind: Kind = isVoid ? "void" : "open";
  const parts: Part[] = [{ text: `<${m[1]}`, kind: tagKind }];
  for (const a of m[2].matchAll(/(\s+)([^\s=]+)(?:(=)("[^"]*"|'[^']*'|\S+))?/g)) {
    parts.push({ text: a[1] }, { text: a[2], kind: "name" });
    if (a[3]) parts.push({ text: "=" }, { text: a[4], kind: "value" });
  }
  parts.push({ text: `${m[3]}>`, kind: tagKind });
  if (m[4]) parts.push({ text: m[4], kind: "content" });
  if (m[5]) parts.push({ text: m[5], kind: "close" });
  return parts;
}

/** MDX: <TagAnatomy code='<a href="/">Beranda</a>' /> — click a part (or its legend chip) to see what it is. */
export function TagAnatomy({ code }: { code: string }) {
  const m = useMessages().diagram;
  const parts = splitTag(code);
  const kinds = [...new Set(parts.flatMap((p) => (p.kind ? [p.kind] : [])))];
  const [active, setActive] = useState<Kind>(kinds[0] ?? "open");

  return (
    <DiagramFrame label={m.tag.label} hint={m.hint}>
      <p className="m-0 overflow-x-auto py-3 font-mono text-body-lg leading-loose break-all whitespace-pre-wrap md:text-h3">
        {parts.map((p, i) =>
          p.kind ? (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              onClick={() => setActive(p.kind!)}
              className={cn("cursor-pointer px-0.5 transition-colors", p.kind === active ? "bg-sun-400 underline decoration-[3px] underline-offset-4" : TINT[p.kind])}
            >
              {p.text}
            </button>
          ) : (
            <span key={i}>{p.text}</span>
          ),
        )}
      </p>
      <div role="group" aria-label={m.tag.label} className="mt-2 flex flex-wrap gap-2">
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === active}
            onClick={() => setActive(k)}
            className={cn("cursor-pointer border-[3px] border-ink px-2.5 py-1 font-pixel text-body", k === active ? "bg-sun-400" : TINT[k])}
          >
            {m.tag[k]}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 mb-0 text-body">
        <strong>{m.tag[active]}:</strong> {m.tag.about[active]}
      </p>
    </DiagramFrame>
  );
}
