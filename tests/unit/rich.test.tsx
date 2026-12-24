import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { plain, Rich } from "@/components/exercise/Rich";

const html = (text: string) => renderToStaticMarkup(<Rich text={text} />).replace(/ class="[^"]*"/g, "");

it("shows code and bold, and leaves stars inside code alone", () => {
  expect(html("Pilih **3500**, lalu `2 ** 3`.")).toBe("Pilih <strong>3500</strong>, lalu <code>2 ** 3</code>.");
  expect(html("**Hanya `menu.txt`**")).toBe("<strong>Hanya <code>menu.txt</code></strong>");
});

it("treats bold that is still being typed as bold", () => {
  for (const typed of ["harga **35", "harga **3500*"]) expect(html(typed)).toMatch(/^harga <strong>35(00)?<\/strong>$/);
});

it("removes the marks for plain text", () => {
  expect(plain("Pilih **hanya** `a ** b`")).toBe("Pilih hanya a ** b");
});
