import { getExercise } from "@/lib/exercises";
import { ScenePlayer } from "./ScenePlayer";
export { CyberNotes } from "./CyberNotes";

export function CyberScene({ id }: { id: string }) {
  const e = getExercise(id);
  if (e?.type !== "cyber") throw Error("Unknown cyber scene " + id);
  return <ScenePlayer key={id} data={e.scene} />;
}
