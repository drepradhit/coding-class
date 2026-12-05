import type { Metadata } from "next";
import { Suspense } from "react";
import { ExerciseList } from "@/components/exercise/ExerciseList";
import { Skeleton } from "@/components/ui/Skeleton";
import { allExercises } from "@/lib/exercises";

export const metadata: Metadata = {
  title: "Latihan",
  description: "Kuis, isi bagian kosong, dan tantangan kode HTML, CSS, JavaScript dengan pengecekan otomatis.",
};

export default function LatihanPage() {
  const items = allExercises().map(({ id, track, type, title, prompt, xp }) => ({ id, track, type, title, prompt, xp }));
  return (
    <div className="flex flex-col gap-6">
      <header className="flex max-w-[60ch] flex-col gap-2">
        <h1 className="text-h1">Latihan</h1>
        <p className="text-secondary">Jawabanmu langsung dicek di browser. Benar di percobaan pertama dapat XP penuh.</p>
      </header>
      <Suspense fallback={<Skeleton className="h-96 w-full rounded-card" />}>
        <ExerciseList items={items} />
      </Suspense>
    </div>
  );
}
