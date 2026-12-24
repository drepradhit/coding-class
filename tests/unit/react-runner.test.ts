import { describe, expect, it } from "vitest";
import { en } from "@/lib/i18n/en";
import { compileReact } from "@/lib/runners/react";

const compile = (code: string) => compileReact(code, en.react);

describe("compileReact", () => {
  it("turns imports into globals and shows the default component", async () => {
    const js = await compile('import "./App.css";\nimport { useState as use } from "react";\nexport function Cake() { return <b>x</b>; }\nconst App = () => <Cake />;\nexport default App;');
    expect(js).toContain("useState: use");
    expect(js).toContain("= React");
    expect(js).toContain('React.createElement("b", null, "x")');
    expect(js).toContain("React.createElement(App)");
    expect(js).not.toMatch(/\b(import|export)\b/);
  });

  it("names the line, the missing component and files that cannot be there", async () => {
    await expect(compile("export default function App() {\n  return <p>hi</b>;\n}")).rejects.toThrow(/^Line 2: .*closing tag/);
    await expect(compile("function App() { return null; }")).rejects.toThrow("export default");
    await expect(compile('import Cake from "./Cake.jsx";')).rejects.toThrow('"./Cake.jsx"');
  });
});
