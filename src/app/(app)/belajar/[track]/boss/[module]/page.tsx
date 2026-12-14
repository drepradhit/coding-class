import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CyberExam } from "@/components/cyber/CyberExam";
import { examFor } from "../../../../../../../content/exercises/cyber";
import { BossFight } from "@/components/boss/BossFight";
import { bossKey, fightable, pickRounds } from "@/lib/boss";
import { lessonUrl, trackModules } from "@/lib/content";
import type { Exercise } from "@/lib/exercise";
import { getExercise } from "@/lib/exercises";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { TRACKS } from "@/lib/tracks";

export function generateStaticParams() {
  return Object.keys(TRACKS).flatMap((track) => trackModules(track).map((m) => ({ track, module: m.slug })));
}

async function area(params: PageProps<"/belajar/[track]/boss/[module]">["params"]) {
  const { track, module } = await params;
  const locale = await getLocale();
  const modules = trackModules(track, locale);
  const i = modules.findIndex((m) => m.slug === module);
  return i < 0 ? null : { track, locale, mod: modules[i]!, next: modules[i + 1]?.lessons[0] };
}

export async function generateMetadata({ params }: PageProps<"/belajar/[track]/boss/[module]">): Promise<Metadata> {
  const a = await area(params);
  return { title: a ? (await getMessages()).boss.metaTitle(a.mod.title) : undefined, robots: { index: false } };
}

export default async function BossPage({ params }: PageProps<"/belajar/[track]/boss/[module]">) {
  const a = await area(params);
  if (!a) notFound();
  const m = await getMessages();
  const pool = a.mod.lessons
    .flatMap((l) => l.exercises)
    .map((id) => getExercise(id, a.locale))
    .filter((e): e is Exercise => !!e && fightable(e));

  return (
    <div className="flex flex-col gap-4">
      <Link href={`/belajar/${a.track}`} className="w-fit font-pixel text-body-lg hover:underline">
        ← {m.boss.backToMap}
      </Link>
      <h1 className="text-h1">{m.boss.title(a.mod.title)}</h1>
      {a.track === "cyber" ? <CyberExam key={a.mod.slug} area={a.mod.slug} questions={examFor(a.mod.slug)} nextHref={a.next && lessonUrl(a.next)} /> : <>
      <p className="max-w-[60ch] text-secondary">{m.boss.lead}</p>
      <BossFight id={bossKey(a.track, a.mod.slug)} rounds={pickRounds(pool)} mapHref={`/belajar/${a.track}`} nextHref={a.next && lessonUrl(a.next)} />
      </>}
    </div>
  );
}
