import { create } from "zustand";
import type { SceneData } from "./schema";

// Only fixed choices from the simulation can enter notes. No free text,
// identity, storage or progress sync. A replay replaces that row's observation.
type Observations = {
  rows: Record<string, Record<number, string>>;
  record: (
    scene: SceneData,
    index: number,
    prediction: string,
    observation: string,
  ) => void;
};
export const useObservations = create<Observations>((set) => ({
  rows: {},
  record(scene, index, prediction, observation) {
    const path = scene.paths[index];
    if (
      !path ||
      ![prediction, observation].every((value) =>
        scene.paths.some((p) => p[2] === value),
      )
    )
      return;
    const line = [
      path[0],
      "Prediksi " + prediction,
      "Observasi " + observation,
      "Hasil simulasi " + path[2],
    ].join(" · ");
    set(({ rows }) => ({
      rows: {
        ...rows,
        [scene.source]: { ...rows[scene.source], [index]: line },
      },
    }));
  },
}));
