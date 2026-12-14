"use client";
import Link from "next/link";
import { useState } from "react";
import { Buddy } from "@/components/illustrations/Buddy";
import { confetti } from "@/components/exercise/feedback";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useHydrated, useProgress } from "@/lib/progress/store";
import { bossKey } from "@/lib/boss";
import type { Rubric } from "@/lib/cyber/schema";
import { grade, type Grade } from "@/lib/cyber/grade";
import { AnswerField } from "./CyberQuest";
import { Ask, safeAnswer } from "./Ask";

export function CyberExam({
  area,
  questions,
  nextHref,
}: {
  area: string;
  questions: (Rubric & { slug: string; title: string })[];
  nextHref?: string;
}) {
  const [answers, setAnswers] = useState(() => questions.map(() => ""));
  const [grades, setGrades] = useState<Grade[]>();
  const [xp, setXp] = useState(0);
  const hydrated = useHydrated();
  const locale = useLocale(),
    m = useMessages();
  const unanswered = answers.filter((a) => !a.trim()).length;
  const total = 2 * questions.length;
  const score =
    grades?.reduce(
      (n, g) => n + (typeof g.score === "number" ? g.score : 0),
      0,
    ) ?? 0;
  const uncertain = grades?.some((g) => g.score === "needs_review");
  const won = score >= total * 0.8 && !uncertain;
  function submit() {
    const results = questions.map((q, i) => grade(q, answers[i]));
    setGrades(results);
    if (
      results.every((g) => g.score !== "needs_review") &&
      results.reduce((s, g) => s + Number(g.score), 0) >= total * 0.8
    ) {
      setXp(useProgress.getState().defeatBoss(bossKey("cyber", area)));
      void confetti();
    }
  }
  return (
    <div lang="id" className="grid max-w-[760px] gap-5">
      {locale === "en" && <p lang="en">{m.lesson.translationMissing}</p>}
      <Panel
        tone="coral"
        title="Ujian akhir area"
        meta={`${questions.length} soal`}
      >
        <div className="flex items-center justify-between gap-4 bg-page p-4">
          <Buddy action={won ? "victory" : "ready"} className="h-16" />
          <strong className="font-pixel text-h3">Target 80%</strong>
          <PixelIcon name="bug" size={48} />
        </div>
        <div className="mt-4">
          Tutup catatan. Isi setiap kotak dengan kesimpulan dan alasan singkat.
          Untuk nama atau kode, cukup tulis istilahnya. Tekan{" "}
          <b>Kumpulkan ujian</b> di akhir untuk melihat nilai 0–2 per soal.
          Jawaban yang belum jelas harus diperbaiki sebelum lulus.
        </div>
      </Panel>
      {questions.map((q, i) => {
        const result = grades?.[i];
        return (
          <Panel
            key={i}
            title={`${i + 1} · ${q.title}`}
            tone={result?.score === 2 ? "teal" : "sun"}
            bodyClassName="grid gap-4"
          >
            <AnswerField
              question={q.question}
              disabled={!!grades}
              value={answers[i]}
              onChange={(v) =>
                setAnswers(answers.map((a, j) => (j === i ? v : a)))
              }
            />
            {result && (
              <>
                <strong>
                  {result.score === "needs_review"
                    ? "Perlu ditinjau"
                    : result.score + " / 2"}{" "}
                  · {result.message}
                </strong>
                <p>Contoh jawaban · {q.model}</p>
                <p>{q.feedback}</p>
                {result.score !== 2 && (
                  <Link className="underline" href={"/belajar/cyber/" + q.slug}>
                    Latih kembali · {q.title}
                  </Link>
                )}
                <Ask
                  title={q.title}
                  concept="Tinjauan ujian"
                  question={q.question}
                  answer={safeAnswer(answers[i], q.model)}
                  feedback={q.feedback}
                />
              </>
            )}
          </Panel>
        );
      })}
      {!grades ? (
        <>
          <p role="status">{unanswered} soal belum dijawab</p>
          <Button disabled={!hydrated || !!unanswered} onClick={submit}>
            Kumpulkan ujian
          </Button>
        </>
      ) : (
        <>
          <strong role="status" className="bg-sun-50 p-4 pixel">
            {won
              ? "Bos dikalahkan"
              : uncertain
                ? "Perlu ditinjau"
                : "Ulangi konsep yang belum tepat"}{" "}
            · {score} / {total} · {Math.floor((100 * score) / total)}% · +{xp}{" "}
            XP
          </strong>
          {won && (
            <Link
              className={buttonClasses()}
              href={nextHref ?? "/belajar/cyber"}
            >
              {nextHref ? "Area berikutnya" : "Kembali ke peta"}
            </Link>
          )}
          <Button
            variant="secondary"
            onClick={() => {
              setAnswers(
                answers.map((a, i) => (!won && grades[i].score === 2 ? a : "")),
              );
              setGrades(undefined);
              window.scrollTo(0, 0);
            }}
          >
            {won ? "Ulangi ujian" : "Perbaiki jawaban"}
          </Button>
        </>
      )}
    </div>
  );
}
