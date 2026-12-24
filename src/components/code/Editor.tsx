"use client";

import { css } from "@codemirror/lang-css";
import { html } from "@codemirror/lang-html";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { sql } from "@codemirror/lang-sql";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { Prec } from "@codemirror/state";
import { EditorView, keymap, ViewPlugin } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";
import CodeMirror from "@uiw/react-codemirror";
import { useMemo } from "react";
import type { FileKind } from "@/lib/runners/types";

const LANGS = { html: () => html(), css: () => css(), js: () => javascript(), jsx: () => javascript({ jsx: true }), py: () => python(), sql: () => sql() };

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
    "&": { backgroundColor: "#1B2033", color: "#E8E9F0", height: "100%", fontSize: "var(--editor-size)" },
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

/** The code font can arrive after the first measurement; without a second one the line numbers slip away from their lines. */
const measureAfterFonts = ViewPlugin.define((view) => {
  const measure = () => view.requestMeasure();
  document.fonts.addEventListener("loadingdone", measure);
  return { destroy: () => document.fonts.removeEventListener("loadingdone", measure) };
});

type EditorProps = { value: string; lang: FileKind; label: string; onChange: (v: string) => void; onRun: () => void };

export default function Editor({ value, lang, label, onChange, onRun }: EditorProps) {
  const extensions = useMemo(
    () => [
      LANGS[lang](),
      theme,
      measureAfterFonts,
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
