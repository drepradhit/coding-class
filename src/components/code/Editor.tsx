"use client";

import { css } from "@codemirror/lang-css";
import { html } from "@codemirror/lang-html";
import { javascript } from "@codemirror/lang-javascript";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { Prec } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";
import CodeMirror from "@uiw/react-codemirror";
import { useMemo } from "react";
import type { FileKind } from "@/lib/runners/types";

const LANGS = { html: () => html(), css: () => css(), js: () => javascript() };

// Same palette as the Shiki theme in src/lib/shiki-theme.ts.
const highlight = HighlightStyle.define([
  { tag: t.comment, color: "#9A9AAB", fontStyle: "italic" },
  { tag: [t.keyword, t.controlKeyword, t.modifier], color: "#F48FB6" },
  { tag: [t.string, t.attributeValue], color: "#8EE0B5" },
  { tag: [t.number, t.bool, t.null], color: "#F7C948" },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "#9DBDF5" },
  { tag: [t.tagName, t.propertyName], color: "#FFB38A" },
  { tag: [t.attributeName, t.typeName, t.className], color: "#C9B3F8" },
  { tag: [t.punctuation, t.angleBracket, t.operator, t.bracket], color: "#B4B4C0" },
]);

const theme = EditorView.theme(
  {
    "&": { backgroundColor: "#17171C", color: "#E8E6F0", height: "100%", fontSize: "14px" },
    ".cm-content": { fontFamily: "var(--font-mono)", padding: "16px 0", caretColor: "#F4F4F6" },
    ".cm-gutters": { backgroundColor: "#17171C", color: "#71717A", border: "none" },
    ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "#ffffff0a" },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": { backgroundColor: "#ffffff26 !important" },
    "&.cm-focused": { outline: "none" },
    ".cm-cursor": { borderLeftColor: "#F4F4F6" },
    ".cm-scroller": { lineHeight: "1.65" },
  },
  { dark: true },
);

/** `onRun` must be stable (useCallback): it is baked into the keymap extension. */
type EditorProps = { value: string; lang: FileKind; label: string; onChange: (v: string) => void; onRun: () => void };

export default function Editor({ value, lang, label, onChange, onRun }: EditorProps) {
  const extensions = useMemo(
    () => [
      LANGS[lang](),
      theme,
      syntaxHighlighting(highlight),
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({ "aria-label": label }),
      Prec.highest(keymap.of([{ key: "Mod-Enter", run: () => (onRun(), true) }])),
    ],
    [lang, label, onRun],
  );
  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      extensions={extensions}
      theme="none"
      height="100%"
      className="h-full"
      basicSetup={{ foldGutter: false, highlightActiveLine: false, highlightActiveLineGutter: false, searchKeymap: false }}
    />
  );
}
