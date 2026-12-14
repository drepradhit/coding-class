import { writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import css from "../content/walkthroughs/css.json";
import html from "../content/walkthroughs/html.json";
import uiux from "../content/walkthroughs/uiux.json";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
await page.route("**/*", (r) => r.abort());
await page.evaluate("globalThis.__name = fn => fn"); // tsx keeps function names via this helper.
const evidence: {
  key: string;
  input: string;
  operation: string;
  actual: string;
  expected: string;
}[] = [];
try {
  for (const [key, w] of Object.entries({ ...css, ...html, ...uiux })) {
    for (const idx of [1, 2]) {
      await page.setContent(w.preview[idx]!);
      const expected = idx === 1 ? w.end : w.other;
      const actual = await page.evaluate(
        ({ op, expected }) => {
          const el = (s: string) => document.querySelector<HTMLElement>(s)!;
          const style = (s: string) => getComputedStyle(el(s));
          const text = document.body.innerText;
          const color = (actual: string) => {
            const span = document.createElement("span");
            span.style.color = expected;
            document.body.append(span);
            return getComputedStyle(span).color === actual ? expected : actual;
          };
          const a = el(".a");
          switch (op) {
            case "columns": {
              const children = document.querySelectorAll<HTMLElement>(
                a ? ".box>div" : "button",
              );
              return [...children].filter(
                (child) => child.offsetTop === children[0]!.offsetTop,
              ).length;
            }
            case "background":
              return color(style(".a").backgroundColor);
            case ".a::after → content":
              return getComputedStyle(a, "::after").content.replaceAll('"', "");
            case "width":
              return style(".a").width;
            case "border-box width":
              return a.offsetWidth + "px";
            case "content width":
              return (
                a.clientWidth - 2 * parseFloat(style(".a").paddingLeft) + "px"
              );
            case "font-size":
              return style(".a").fontSize;
            case "Tea":
              return a.innerText;
            case "border-width":
              return style(".a").borderTopWidth;
            case "Tea · display":
              return style(".a").display;
            case "flex-direction":
              return style(".box").flexDirection;
            case "justify-content":
              return style(".box").justifyContent.replace(/^flow-/, "flex-");
            case "Tea · flex-grow":
              return style(".a").flexGrow;
            case "first · left":
              return a.offsetLeft < el(".b").offsetLeft ? "Tea" : "Ice";
            case "Δx":
            case "Δx · 100%":
              return new DOMMatrix(style(".a").transform).e + "px";
            case "marker":
              return style(".a").listStyleType;
            case "focus · outline-width":
              el("input").focus();
              return style("input").outlineWidth;
            case "gap":
              return style(".box").gap;
            case "DOM · heading level":
              return el("h1,h2,h3").tagName[1];
            case "document.title":
              return document.title;
            case "body.innerText":
              return text;
            case "a.hash":
            case "nav a → hash":
              return el("a").getAttribute("href");
            case "/docs/ + href":
              return new URL(
                el("a").getAttribute("href")!,
                "https://example.invalid/docs/",
              ).pathname;
            case "picture.children.length":
              return el("picture").children.length;
            case "li · count":
              return document.querySelectorAll("li").length;
            case "tr.cells.length":
              return el("tr").children.length;
            case "display · first element":
              return getComputedStyle(document.body.firstElementChild!).display;
            case ".tag → id":
              return el(".tag").id;
            case "input.checkValidity()":
              return document.querySelector("input")!.checkValidity();
            case "document.documentElement.lang":
              return document.documentElement.lang;
            case "og:title → content":
              return el("meta[property]").getAttribute("content");
            case "aria-label":
              return el("button").getAttribute("aria-label");
            case "circle → r":
              return el("circle").getAttribute("r");
            case "p.dataset.id":
              return JSON.stringify(el("p").dataset.id);
            case "CTA · padding":
              return style("button").paddingTop;
            case "Test · step":
              return text.split(" → ").indexOf("Test") + 1;
            case "success rate":
              return (
                (100 * [...text].filter((c) => c === "✓").length) /
                  text.replaceAll(" ", "").length +
                "%"
              );
            case "transitions":
            case "depth · Shop=0":
              return text.split("→").length - 1;
            case "border-style":
              return style("div").borderTopStyle;
            case "Title / 16px":
              return parseFloat(style("b").fontSize) / 16;
            case "gap / 8px":
              return parseFloat(style("div").gap) / 8;
            case "Buy · background":
              return color(style("button").backgroundColor);
            case "line-height / 16px":
              return parseFloat(style("div").lineHeight) / 16;
            case "contrast": {
              const luminance = (c: string) =>
                c
                  .match(/\d+/g)!
                  .map(Number)
                  .reduce(
                    (sum, n, i) =>
                      sum +
                      [0.2126, 0.7152, 0.0722][i]! *
                        (n <= 10
                          ? n / 3294.6
                          : ((n / 255 + 0.055) / 1.055) ** 2.4),
                    0,
                  );
              const l = luminance(style("div").color),
                b = luminance(style("div").backgroundColor);
              return (
                Number(
                  ((Math.max(l, b) + 0.05) / (Math.min(l, b) + 0.05)).toFixed(
                    2,
                  ),
                ) + ":1"
              );
            }
            case "button · count":
              return document.querySelectorAll("button").length;
            case "required":
              return el("input").hasAttribute("required");
            case "current":
              return text.split(" › ").at(-1);
            case "disabled":
              return el("button").hasAttribute("disabled");
            case "action":
              return el("button").innerText;
            default:
              if (op.endsWith("color")) return color(style(".a").color);
              const [tag, prop] = op.split(".");
              return String(Reflect.get(el(tag!), prop!));
          }
        },
        { op: w.action, expected },
      );
      if (String(actual) !== expected) {
        console.error(key, idx, actual, expected);
        process.exitCode = 1;
      }
      evidence.push({
        key,
        input: idx === 1 ? w.start : w.variant,
        operation: w.action,
        actual: String(actual),
        expected,
      });
    }
  }
} finally {
  await browser.close();
}
if (process.env.PREVIEW_REPORT)
  writeFileSync(
    process.env.PREVIEW_REPORT,
    JSON.stringify(evidence, null, 2) + "\n",
  );
console.log(evidence.length, "rendered comparisons");
