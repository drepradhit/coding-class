import { renderToStaticMarkup } from "react-dom/server";
import { exercises } from "../../content/exercises";
import { walkthrough } from "../../content/walkthroughs";
import { Remedial } from "@/components/exercise/Guidance";

vi.mock("@/components/i18n/I18nProvider", () => ({ useLocale: () => "id" }));

const registry = exercises.filter((e) => e.type !== "cyber");
for (const track of new Set(registry.map((e) => e.track))) {
  test(
    track +
      " · practice after a miss, optional solution after two, hidden in exams",
    () => {
      for (const item of registry.filter((e) => e.track === track)) {
        const exercise = { ...item, walk: walkthrough(item.id, "id") };
        const render = (misses: number, boss = false) =>
          renderToStaticMarkup(
            <Remedial exercise={exercise} misses={misses} boss={boss} />,
          );
        const first = render(1);
        const retry = render(2);
        const boss = render(2, true);
        expect(first, item.id).toContain("data-practice");
        expect(first, item.id).not.toContain("<pre");
        expect(retry, item.id).toContain("Lihat satu solusi");
        expect(retry, item.id).toContain("<pre");
        expect(boss, item.id).not.toContain("<pre");
        expect(boss, item.id).not.toContain("Ask GPT");
      }
    },
  );
}
