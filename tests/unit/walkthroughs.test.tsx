import { readFileSync } from "node:fs";
import { fireEvent, render } from "@testing-library/react";
import { walkthrough } from "../../content/walkthroughs";
import { Walkthrough } from "@/components/learning/Walkthrough";

let language: "id" | "en" = "id";
vi.mock("@/components/i18n/I18nProvider", () => ({
  useLocale: () => language,
}));
vi.mock("@/components/ui/Toast", () => ({
  useToast: () => ({ show: vi.fn() }),
}));

const rows: { locale: "id" | "en"; track: string; slug: string }[] =
  Object.values(
    JSON.parse(readFileSync("docs/course-qa/ledger.json", "utf8")).lessons,
  );
for (const { track, slug, locale } of rows) {
  const key = track + "/" + slug;
  test(locale + " · " + key, () => {
    language = locale;
    const w = walkthrough(key, locale);
    const { container, getByText } = render(<Walkthrough w={w} />);
    const click = (selector: string) =>
      fireEvent.click(container.querySelector(selector)!);
    const next = () => click("[data-next]");
    const stage = () => container.querySelector('[aria-current="step"]')!;
    const first = stage();
    expect(container.textContent).toContain(w.goal);
    next();
    expect(stage().textContent).toContain(w.action);
    fireEvent.click(
      getByText(locale === "id" ? "Kembali" : "Back", { selector: "button" }),
    );
    expect(stage()).toBe(first);
    next();
    next();
    const choices = [...container.querySelectorAll("[data-practice] button")];
    expect(choices).toHaveLength(2);
    const choose = (label: string) =>
      fireEvent.click(choices.find((el) => el.textContent === label)!);
    const feedback = () =>
      container.querySelector('[data-practice] [role="status"]')!.textContent;
    choose(w.end);
    expect(feedback()).toContain(w.start);
    choose(w.other);
    expect(feedback()).toContain(w.other);
    fireEvent.click(
      getByText(
        locale === "id" ? "Telusuri masukan kedua" : "Trace second input",
        { selector: "button" },
      ),
    );
    expect(stage()).toBe(first);
    next();
    next();
    expect(container.querySelector("[data-practice]")).toBeNull();
    if (w.preview)
      expect(
        container.querySelector("iframe")!.getAttribute("srcdoc"),
      ).toContain(w.preview[2]);
    click("[data-advance]");
    const comparison = container.querySelector("[data-comparison]")!;
    for (const value of [w.start, w.action, w.end, w.variant, w.other])
      expect(comparison.textContent).toContain(value);
    expect(comparison.querySelectorAll("button")).toHaveLength(2);
    click("[data-comparison] button");
    expect(stage().textContent).toContain(w.start);
    click("[data-reset]");
    expect(stage().textContent).toContain(w.start);
    expect(container.querySelector("[data-next]")).toBeEnabled();
  });
}
