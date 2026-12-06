"use client";

import type { Exercise } from "@/lib/exercise";
import { CodeChallenge } from "./CodeChallenge";
import { FillBlank } from "./FillBlank";
import { Parsons } from "./Parsons";
import { Quiz } from "./Quiz";

/** `onResult` lets a host (the boss fight) react to each check. */
export function ExerciseView({ exercise, linkTitle, onResult }: { exercise: Exercise; linkTitle?: boolean; onResult?: (ok: boolean) => void }) {
  const p = { linkTitle, onResult };
  if (exercise.type === "quiz") return <Quiz exercise={exercise} {...p} />;
  if (exercise.type === "fill-blank") return <FillBlank exercise={exercise} {...p} />;
  if (exercise.type === "parsons") return <Parsons exercise={exercise} {...p} />;
  return <CodeChallenge exercise={exercise} {...p} />;
}
