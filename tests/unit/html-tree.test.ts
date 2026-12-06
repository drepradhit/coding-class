import { describe, expect, it } from "vitest";
import { parseHtml } from "@/lib/html-tree";

describe("parseHtml", () => {
  it("nests elements, keeps attributes and text, drops doctype and comments", () => {
    const tree = parseHtml(`<!DOCTYPE html><!-- hi --><html lang="id"><body><p class='a' hidden>Halo <b>kamu</b></p><img src=x.png alt="Foto"><br/></body></html>`);
    expect(tree).toEqual([
      {
        tag: "html",
        attrs: [["lang", "id"]],
        children: [
          {
            tag: "body",
            attrs: [],
            children: [
              { tag: "p", attrs: [["class", "a"], ["hidden", ""]], children: [{ text: "Halo" }, { tag: "b", attrs: [], children: [{ text: "kamu" }] }] },
              { tag: "img", attrs: [["src", "x.png"], ["alt", "Foto"]], children: [] },
              { tag: "br", attrs: [], children: [] },
            ],
          },
        ],
      },
    ]);
  });

  it("closes skipped elements when an outer one closes", () => {
    expect(parseHtml("<ul><li>a<li>b</ul><p>c</p>")).toEqual([
      { tag: "ul", attrs: [], children: [{ tag: "li", attrs: [], children: [{ text: "a" }, { tag: "li", attrs: [], children: [{ text: "b" }] }] }] },
      { tag: "p", attrs: [], children: [{ text: "c" }] },
    ]);
  });
});

describe("splitTag", () => {
  it("labels every part of an element", async () => {
    const { splitTag } = await import("@/components/diagram/TagAnatomy");
    expect(splitTag(`<a href="/" target="_blank">Beranda</a>`)).toEqual([
      { text: "<a", kind: "open" },
      { text: " " },
      { text: "href", kind: "name" },
      { text: "=" },
      { text: `"/"`, kind: "value" },
      { text: " " },
      { text: "target", kind: "name" },
      { text: "=" },
      { text: `"_blank"`, kind: "value" },
      { text: ">", kind: "open" },
      { text: "Beranda", kind: "content" },
      { text: "</a>", kind: "close" },
    ]);
    expect(splitTag(`<img src="a.png" alt="Kucing" />`).map((p) => p.kind ?? "-")).toEqual(["void", "-", "name", "-", "value", "-", "name", "-", "value", "void"]);
  });
});
