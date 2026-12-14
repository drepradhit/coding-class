/** Vector labels stay selectable in the exported PDF. No markup from lessons is evaluated. */
export function traceDiagram(d: Document, rows: string[], en: boolean) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = d.createElementNS(ns, "svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", rows.join(" → "));
  const labels = en
    ? ["Input", "Operation", "Result"]
    : ["Masukan", "Operasi", "Hasil"];
  function draw(
    tag: string,
    attrs: Record<string, string | number>,
    value?: string,
  ) {
    const item = d.createElementNS(ns, tag);
    for (const [name, v] of Object.entries(attrs))
      item.setAttribute(name, String(v));
    if (value) item.textContent = value;
    svg.append(item);
  }
  let y = 4;
  rows.forEach((row, i) => {
    const lines = row.split("\n").flatMap((s) => s.match(/.{1,48}/gu) ?? [""]);
    const height = 20 + lines.length * 22;
    draw("rect", {
      x: 4,
      y,
      width: 660,
      height,
      fill: ["#dcf4ff", "#ffe291", "#a2f3de"][i]!,
      stroke: "#1f2040",
      "stroke-width": 3,
    });
    draw("text", { x: 18, y: y + 26, "font-weight": 700 }, labels[i]);
    lines.forEach((line, j) =>
      draw(
        "text",
        {
          x: 142,
          y: y + 26 + j * 22,
          "font-family": "monospace",
          "xml:space": "preserve",
        },
        line,
      ),
    );
    y += height;
    if (i < 2) {
      draw("path", {
        d: "M324 " + y + " h16 v10 h8 l-16 13 -16 -13 h8z",
        fill: "#1f2040",
      });
      y += 24;
    }
  });
  svg.setAttribute("viewBox", "0 0 668 " + (y + 4));
  return svg;
}
