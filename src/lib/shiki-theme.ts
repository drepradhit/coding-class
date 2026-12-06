import type { ThemeRegistration } from "shiki";

// Code theme (DESIGN.md v3): bg --code-bg, accents are the tone inks.
// Every foreground clears 4.5:1 on #0B0D12.
export const codeTheme: ThemeRegistration = {
  name: "coding-class-dark",
  type: "dark",
  colors: { "editor.background": "#0B0D12", "editor.foreground": "#E6E8EE" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#8B94A6", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "keyword.operator.new", "keyword.control"], settings: { foreground: "#FF9478" } },
    { scope: ["string", "string.quoted", "attribute-value"], settings: { foreground: "#7CE8B0" } },
    { scope: ["constant.numeric", "constant.language", "support.constant"], settings: { foreground: "#F7CD66" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#7DB9FF" } },
    { scope: ["entity.name.tag", "support.type.property-name", "meta.property-name"], settings: { foreground: "#FF9478" } },
    { scope: ["entity.other.attribute-name", "variable.parameter", "entity.name.type"], settings: { foreground: "#D2B8FF" } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#B0B7C5" } },
  ],
};
