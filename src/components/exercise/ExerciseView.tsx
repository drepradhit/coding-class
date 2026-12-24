"use client";

import type { Exercise } from "@/lib/exercise";
import { CanvasLab } from "./CanvasLab";
import { CodeChallenge } from "./CodeChallenge";
import { SiblingsContext } from "./ExerciseShell";
import { FillBlank } from "./FillBlank";
import { Parsons } from "./Parsons";
import { Quiz } from "./Quiz";
import { TerminalLab } from "./TerminalLab";

export function ExerciseView({ exercise, linkTitle, onResult, siblings }: { exercise: Exercise; linkTitle?: boolean; onResult?: (ok: boolean) => void; siblings?: string[] }) {
  const p = { linkTitle, onResult };
  const view =
    exercise.type === "quiz" ? <Quiz exercise={exercise} {...p} /> : exercise.type === "fill-blank" ? <FillBlank exercise={exercise} {...p} /> : exercise.type === "parsons" ? <Parsons exercise={exercise} {...p} /> : exercise.type === "terminal" ? <TerminalLab key={exercise.id} exercise={exercise} {...p} /> : exercise.type === "canvas" ? <CanvasLab key={exercise.id} exercise={exercise} {...p} /> : <CodeChallenge exercise={exercise} {...p} />;
  return siblings ? <SiblingsContext.Provider value={siblings}>{view}</SiblingsContext.Provider> : view;
}
