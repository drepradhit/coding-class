import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { plain } from "@/components/exercise/Rich";
import { allLessons, lessonUrl } from "@/lib/content";
import { allExercises, getExercise } from "@/lib/exercises";
import { getLocale, getMessages } from "@/lib/i18n/server";

export function generateStaticParams() {
  return allExercises().map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/latihan/[id]">): Promise<Metadata> {
  const e = getExercise((await params).id, await getLocale());
  return e ? { title: (await getMessages()).exercise.pageTitle(e.title), description: plain(e.prompt) } : {};
}

export default async function LatihanDetail({ params }: PageProps<"/latihan/[id]">) {
  const locale = await getLocale();
  const m = await getMessages();
  const e = getExercise((await params).id, locale);
  if (!e) notFound();
  const lesson = allLessons(locale).find((l) => l.exercises.includes(e.id));
  return (
    <div className="mx-auto flex max-w-[760px] flex-col gap-4" data-pagefind-body data-pagefind-filter="tipe:Latihan">
      <Link href="/latihan" className="flex w-fit items-center gap-1.5 rounded-control text-small font-semibold text-secondary hover:text-primary">
        <ArrowLeft weight="bold" size={14} aria-hidden="true" />
        {m.exercise.back}
      </Link>
      <h1 className="text-h1">{e.title}</h1>
      <ExerciseView exercise={e} siblings={allExercises().map((x) => x.id)} />
      {lesson && (
        <p className="text-small text-secondary">
          {m.exercise.reread}{" "}
          <Link href={lessonUrl(lesson)} className="font-semibold text-primary underline underline-offset-4">
            {lesson.title}
          </Link>
          .
        </p>
      )}
    </div>
  );
}
