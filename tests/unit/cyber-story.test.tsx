import { renderToStaticMarkup } from "react-dom/server";
import { cyber } from "../../content/exercises/cyber";
import { stories } from "../../content/cyber/stories";
import { Stage } from "@/components/cyber/Stage";

test("every lesson has a playable sequence with a comparison for each scene", () => {
  expect(Object.keys(stories).sort()).toEqual(
    cyber.map((e) => e.scene.source).sort(),
  );
  for (const {
    scene: { source },
  } of cyber) {
    const shots = stories[source];
    expect(new Set(shots.map(([title]) => title)).size).toBe(shots.length);
    for (const shot of shots) {
      const [title, , , , caption, summary] = shot;
      expect(caption.length).toBeLessThan(150);
      expect(summary.trim()).toBeTruthy();
      const states = [0, 0.3, 0.56, 0.83, 1].map((p) =>
        renderToStaticMarkup(<Stage source={source} shot={shot} p={p} />),
      );
      expect(new Set(states).size, source + " " + title).toBeGreaterThanOrEqual(
        3,
      );
      for (const svg of states)
        expect(svg).not.toMatch(/NaN|undefined|Infinity|(?:height|width)="-/);
    }
  }
});
