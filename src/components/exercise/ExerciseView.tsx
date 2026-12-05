"use client";

import type { Exercise } from "@/lib/exercise";
import { CodeChallenge } from "./CodeChallenge";
import { FillBlank } from "./FillBlank";
import { Quiz } from "./Quiz";

export function ExerciseView({
  exercise,
  linkTitle,
}: {
  exercise: Exercise;
  linkTitle?: boolean;
}) {
  if (exercise.type === "quiz")
    return <Quiz exercise={exercise} linkTitle={linkTitle} />;
  if (exercise.type === "fill-blank")
    return <FillBlank exercise={exercise} linkTitle={linkTitle} />;
  return <CodeChallenge exercise={exercise} linkTitle={linkTitle} />;
}
