import type { Metadata } from "next";
import { ExerciseList } from "@/components/exercise/ExerciseList";
import { plain } from "@/components/exercise/Rich";
import { allExercises } from "@/lib/exercises";
import { getLocale, getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: m.exercise.title, description: m.exercise.intro };
}

export default async function LatihanPage() {
  const m = await getMessages();
  const items = allExercises(await getLocale()).map(({ id, track, type, title, prompt, xp }) => ({ id, track, type, title, prompt: plain(prompt).slice(0, 160), xp }));
  return (
    <div className="flex flex-col gap-6">
      <header className="flex max-w-[60ch] flex-col gap-2">
        <h1 className="text-h1">{m.exercise.title}</h1>
        <p className="text-secondary">{m.exercise.intro}</p>
      </header>
      <ExerciseList items={items} />
    </div>
  );
}
