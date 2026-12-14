import { defineExercise, type Exercise } from "../../src/lib/exercise";
import foundation from "../cyber/foundation.json";
import web from "../cyber/web.json";
import evidence from "../cyber/evidence.json";
import defense from "../cyber/defense.json";
import assessment from "../cyber/assessment.json";
import career from "../cyber/career.json";
import { scene } from "../../src/lib/cyber/schema";

export const cyber = [foundation, web, evidence, defense, assessment, career]
  .flat()
  .map((raw) => {
    const data = scene.parse(raw);
    return defineExercise({
      id: "cyber-" + data.source + "-01",
      track: "cyber",
      type: "cyber",
      title: data.title,
      prompt: data.prompt,
      hint: data.hint,
      scene: data,
      xp: 30,
    }) as Extract<Exercise, { type: "cyber" }>;
  });

export function examFor(area: string) {
  const lessons = cyber.filter((e) => e.scene.slug.startsWith(area + "/"));
  return [0, 1].flatMap((round) =>
    lessons.flatMap(({ scene }) => {
      const index = scene.exam[round];
      return index === undefined
        ? []
        : [{ ...scene.questions[index], slug: scene.slug, title: scene.title }];
    }),
  );
}
