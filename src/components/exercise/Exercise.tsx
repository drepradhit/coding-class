import { getExercise } from "@/lib/exercises";
import { getLocale } from "@/lib/i18n/server";
import { ExerciseView } from "./ExerciseView";

export async function Exercise({ id }: { id: string }) {
  const exercise = getExercise(id, await getLocale());
  if (!exercise)
    throw new Error(`Exercise "${id}" not found in content/exercises`);
  return <ExerciseView exercise={exercise} linkTitle />;
}
