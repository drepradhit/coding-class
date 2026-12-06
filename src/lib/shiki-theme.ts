import type { ThemeRegistration } from "shiki";

// Code theme (DESIGN.md v4): the "console" screen, ink background.
// Every foreground clears 6.5:1 on #1F2040.
export const codeTheme: ThemeRegistration = {
  name: "coding-class-dark",
  type: "dark",
  colors: { "editor.background": "#1F2040", "editor.foreground": "#F3F1E8" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#A3A6C2", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "keyword.operator.new", "keyword.control"], settings: { foreground: "#FF9C8A" } },
    { scope: ["string", "string.quoted", "attribute-value"], settings: { foreground: "#9BE38E" } },
    { scope: ["constant.numeric", "constant.language", "support.constant"], settings: { foreground: "#FFD866" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#8CC2FF" } },
    { scope: ["entity.name.tag", "support.type.property-name", "meta.property-name"], settings: { foreground: "#FF9C8A" } },
    { scope: ["entity.other.attribute-name", "variable.parameter", "entity.name.type"], settings: { foreground: "#D7B8FF" } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#C9CBE0" } },
  ],
};
