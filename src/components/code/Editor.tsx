"use client";

import { css } from "@codemirror/lang-css";
import { html } from "@codemirror/lang-html";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { sql } from "@codemirror/lang-sql";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { Prec } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";
import CodeMirror from "@uiw/react-codemirror";
import { useMemo } from "react";
import type { FileKind } from "@/lib/runners/types";
import { slots as slotBoxes } from "./slots";

const LANGS = { html: () => html(), css: () => css(), js: () => javascript(), py: () => python(), sql: () => sql() };

// Same palette as the Shiki theme in src/lib/shiki-theme.ts.
const highlight = HighlightStyle.define([
  { tag: t.comment, color: "#9AA1BB", fontStyle: "italic" },
  { tag: [t.keyword, t.controlKeyword, t.modifier], color: "#F4A28C" },
  { tag: [t.string, t.attributeValue], color: "#8FD3C5" },
  { tag: [t.number, t.bool, t.null], color: "#F5BE45" },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "#9DBDF5" },
  { tag: [t.tagName, t.propertyName], color: "#F4A28C" },
  { tag: [t.attributeName, t.typeName, t.className], color: "#C3B5F2" },
  { tag: [t.punctuation, t.angleBracket, t.operator, t.bracket], color: "#B8BED3" },
]);

const theme = EditorView.theme(
  {
    "&": { backgroundColor: "#1B2033", color: "#E8E9F0", height: "100%", fontSize: "14px" },
    ".cm-content": { fontFamily: "var(--font-mono)", padding: "16px 0", caretColor: "#E8E9F0" },
    ".cm-gutters": { backgroundColor: "#1B2033", color: "#8A92AD", border: "none" },
    ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "#ffffff0a" },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": { backgroundColor: "#ffffff26 !important" },
    "&.cm-focused": { outline: "none" },
    ".cm-cursor": { borderLeftColor: "#E8E9F0" },
    ".cm-scroller": { lineHeight: "1.65" },
  },
  { dark: true },
);

/** `onRun` must be stable (useCallback): it is baked into the keymap extension. */
type EditorProps = { value: string; lang: FileKind; label: string; onChange: (v: string) => void; onRun: () => void; onView?: (view: EditorView) => void; slots?: number[]; slotLabel?: string };

export default function Editor({ value, lang, label, onChange, onRun, onView, slots, slotLabel = "" }: EditorProps) {
  const extensions = useMemo(
    () => [
      LANGS[lang](),
      theme,
      syntaxHighlighting(highlight),
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({ "aria-label": label }),
      Prec.highest(keymap.of([{ key: "Mod-Enter", run: () => (onRun(), true) }])),
      ...(slots?.length ? [slotBoxes(slots, slotLabel)] : []),
    ],
    [lang, label, onRun, slots, slotLabel],
  );
  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      onCreateEditor={onView}
      extensions={extensions}
      theme="none"
      height="100%"
      className="h-full"
      basicSetup={{ foldGutter: false, highlightActiveLine: false, highlightActiveLineGutter: false, searchKeymap: false }}
    />
  );
}
