"use client";

import { CyberQuest } from "../cyber/CyberQuest";
import type { Exercise } from "@/lib/exercise";
import { CodeChallenge } from "./CodeChallenge";
import { SiblingsContext } from "./ExerciseShell";
import { FillBlank } from "./FillBlank";
import { Parsons } from "./Parsons";
import { Quiz } from "./Quiz";

/** `onResult` lets a host (the boss fight) react to each check. `siblings` enables the
 * "another random exercise" button after a correct answer (standalone /latihan page only). */
export function ExerciseView({ exercise, linkTitle, onResult, siblings }: { exercise: Exercise; linkTitle?: boolean; onResult?: (ok: boolean) => void; siblings?: string[] }) {
  if (exercise.type === "cyber") return <CyberQuest key={exercise.id} exercise={exercise} linkTitle={linkTitle} />;
  const p = { linkTitle, onResult };
  const view =
    exercise.type === "quiz" ? <Quiz exercise={exercise} {...p} /> : exercise.type === "fill-blank" ? <FillBlank exercise={exercise} {...p} /> : exercise.type === "parsons" ? <Parsons exercise={exercise} {...p} /> : <CodeChallenge exercise={exercise} {...p} />;
  return siblings ? <SiblingsContext.Provider value={siblings}>{view}</SiblingsContext.Provider> : view;
}
