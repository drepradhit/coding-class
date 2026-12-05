import { getExercise } from "@/lib/exercises";
import { ExerciseView } from "./ExerciseView";

/** MDX: <Exercise id="html-heading-01" />. An unknown id fails the build instead of rendering nothing. */
export function Exercise({ id }: { id: string }) {
  const exercise = getExercise(id);
  if (!exercise)
    throw new Error(`Latihan "${id}" tidak ditemukan di content/exercises`);
  return <ExerciseView exercise={exercise} linkTitle />;
}
