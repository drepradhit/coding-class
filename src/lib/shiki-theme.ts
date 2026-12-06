import type { ThemeRegistration } from "shiki";

// Dark code theme (DESIGN.md §4.10): bg --code-bg, accents pulled from the pastel palette.
// Every foreground clears 4.5:1 on #1B2033.
export const codeTheme: ThemeRegistration = {
  name: "coding-class-dark",
  type: "dark",
  colors: { "editor.background": "#1B2033", "editor.foreground": "#E8E9F0" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#9AA1BB", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "keyword.operator.new", "keyword.control"], settings: { foreground: "#F4A28C" } },
    { scope: ["string", "string.quoted", "attribute-value"], settings: { foreground: "#8FD3C5" } },
    { scope: ["constant.numeric", "constant.language", "support.constant"], settings: { foreground: "#F5BE45" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#9DBDF5" } },
    { scope: ["entity.name.tag", "support.type.property-name", "meta.property-name"], settings: { foreground: "#F4A28C" } },
    { scope: ["entity.other.attribute-name", "variable.parameter", "entity.name.type"], settings: { foreground: "#C3B5F2" } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#B8BED3" } },
  ],
};
