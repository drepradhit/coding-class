import type { ThemeRegistration } from "shiki";

// Dark code theme (DESIGN.md §4.10): bg --code-bg, accents pulled from the pastel palette.
// Every foreground clears 4.5:1 on #17171C.
export const codeTheme: ThemeRegistration = {
  name: "coding-class-dark",
  type: "dark",
  colors: { "editor.background": "#17171C", "editor.foreground": "#E8E6F0" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#9A9AAB", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "keyword.operator.new", "keyword.control"], settings: { foreground: "#F48FB6" } },
    { scope: ["string", "string.quoted", "attribute-value"], settings: { foreground: "#8EE0B5" } },
    { scope: ["constant.numeric", "constant.language", "support.constant"], settings: { foreground: "#F7C948" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#9DBDF5" } },
    { scope: ["entity.name.tag", "support.type.property-name", "meta.property-name"], settings: { foreground: "#FFB38A" } },
    { scope: ["entity.other.attribute-name", "variable.parameter", "entity.name.type"], settings: { foreground: "#C9B3F8" } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#B4B4C0" } },
  ],
};
