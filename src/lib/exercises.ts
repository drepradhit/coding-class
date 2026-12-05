import { exercises } from "#exercises";

export const allExercises = () => exercises;
export const getExercise = (id: string) => exercises.find((e) => e.id === id);
