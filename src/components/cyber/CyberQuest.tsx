"use client";
import { useState } from "react";
import {
  ExerciseShell,
  useExerciseFeedback,
} from "@/components/exercise/ExerciseShell";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { useHydrated } from "@/lib/progress/store";
import type { Exercise } from "@/lib/exercise";
import { grade, type Grade } from "@/lib/cyber/grade";
import { Ask, safeAnswer } from "./Ask";
import { ScenePlayer } from "./ScenePlayer";
import { Diagram } from "./Diagram";

type Props = {
  exercise: Extract<Exercise, { type: "cyber" }>;
  linkTitle?: boolean;
};

export function AnswerField({
  question,
  value,
  onChange,
  disabled = false,
}: {
  question: string;
  value: string;
  onChange: (s: string) => void;
  disabled?: boolean;
}) {
  return (
    <label className="grid gap-3 text-body">
      <strong>{question}</strong>
      <textarea
        className="min-h-24 w-full bg-surface p-3 text-body pixel"
        value={value}
        maxLength={600}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function Quest({
  exercise: e,
  linkTitle,
  replay,
}: Props & { replay: () => void }) {
  const data = e.scene;
  const [started, start] = useState(false);
  const [choice, select] = useState<number>();
  const [checked, check] = useState(false);
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [grades, setGrades] = useState<(Grade | undefined)[]>([]);
  const [reviewed, review] = useState<number[]>([]);
  const [attempts, remember] = useState<Record<number, string>>({});
  const [remedy, setRemedy] = useState<string>();
  const { report, scope, misses, mood } = useExerciseFeedback(e.id, e.xp);
  const hydrated = useHydrated();
  const option = choice === undefined ? undefined : data.options[choice];
  const question = data.questions[step];
  const answer = answers[step] ?? "";
  const result = grades[step];
  const passed =
    grades.filter((g) => g?.score === 2).length === data.questions.length;
  const row = data.paths[(step + 1) % data.paths.length];
  function move(n: number) {
    setStep(n);
    setRemedy(undefined);
  }
  function assess() {
    const next = grade(question, answer);
    const scores = [...grades];
    scores[step] = next;
    setGrades(scores);
    if (
      next.score === 2 &&
      scores.filter((g) => g?.score === 2).length === data.questions.length
    )
      report(true);
  }
  function retry() {
    remember({ ...attempts, [step]: answer });
    setAnswers({ ...answers, [step]: "" });
    setGrades(grades.map((v, i) => (i === step ? undefined : v)));
    setRemedy(undefined);
  }
  return (
    <ExerciseShell
      id={e.id}
      track={e.track}
      title={
        step < 0
          ? "Misi · " + data.title
          : `Mandiri · ${step + 1} / ${data.questions.length}`
      }
      type={e.type}
      prompt={
        step < 0
          ? data.situation + ". " + data.prompt
          : "Tulis kesimpulan dan alasan dengan kata sendiri. Untuk pertanyaan nama atau kode, cukup tulis istilahnya. Tekan Nilai jawaban untuk melihat skor dan contoh. Raih 2/2 di tiap soal untuk menuntaskan misi."
      }
      linkTitle={linkTitle}
      hint={data.hint}
      explain={data.example}
      scope={scope}
      misses={misses}
      mood={mood}
      showHint={false}
    >
      <div
        data-quest={data.source}
        className="grid min-w-0 gap-4 text-body [overflow-wrap:anywhere] sm:col-start-2"
      >
        {step < 0 ? (
          <>
            <div>
              Tekan <b>Mulai latihan</b>, pilih satu jawaban lalu tekan{" "}
              <b>Periksa jawaban</b>. Alasan akan muncul di bawah pilihan.
              Jawaban benar membuka soal mandiri.
            </div>
            {!started && (
              <Button disabled={!hydrated} onClick={() => start(true)}>
                Mulai latihan
              </Button>
            )}
            <div role="group" aria-label={data.prompt} className="grid gap-3">
              {data.options.map((o, i) => (
                <button
                  key={o.text}
                  type="button"
                  disabled={!started || checked}
                  aria-pressed={choice === i}
                  className="pixel-btn cursor-pointer bg-surface px-4 py-3 text-left text-body disabled:cursor-default aria-pressed:bg-sun-400 aria-pressed:outline-2 aria-pressed:outline-offset-4"
                  onClick={() => select(i)}
                >
                  {choice === i && <span aria-hidden="true">▶ </span>}
                  {o.text}
                </button>
              ))}
            </div>
            {!checked && (
              <Button disabled={!option} onClick={() => check(true)}>
                Periksa jawaban
              </Button>
            )}
            <div role="status">
              {checked && option && (
                <div
                  className={`p-3 pixel ${option.correct ? "bg-teal-50" : "bg-coral-50"}`}
                >
                  <strong>→ {option.correct ? "Benar" : "Belum tepat"}</strong>{" "}
                  · {option.explain}
                </div>
              )}
            </div>
            {checked &&
              (option?.correct ? (
                <Button onClick={() => move(0)}>Soal mandiri</Button>
              ) : (
                <Button
                  onClick={() => {
                    check(false);
                    select(undefined);
                  }}
                >
                  Coba lagi
                </Button>
              ))}
            <Ask
              title={e.title}
              concept={data.situation}
              question={data.prompt}
              answer={option?.text}
              feedback={checked ? option?.explain : ""}
            />
          </>
        ) : (
          <>
            <AnswerField
              question={question.question}
              value={answer}
              onChange={(v) => setAnswers({ ...answers, [step]: v })}
              disabled={!!result}
            />
            {attempts[step] && (
              <details>
                <summary className="cursor-pointer">Jawaban sebelumnya</summary>
                {attempts[step]}
              </details>
            )}
            {!result && (
              <Button disabled={!answer.trim()} onClick={assess}>
                Nilai jawaban
              </Button>
            )}
            <div role="status">
              {result && (
                <div className="grid gap-2 bg-surface p-3 pixel">
                  <strong>
                    {result.score === "needs_review"
                      ? "Perlu ditinjau"
                      : result.score + " / 2"}{" "}
                    · {result.message}
                  </strong>
                  <div>Contoh jawaban · {question.model}</div>
                  {result.score !== 2 && <div>{question.feedback}</div>}
                </div>
              )}
            </div>
            {result && result.score !== 2 && (
              <>
                <strong>Latihan perbaikan</strong>
                <Diagram path={row} hidden={!remedy} />
                <div>
                  Pilih hasil untuk {row[0]} setelah tahap {row[1]}. Cocokkan
                  dengan rekaman, lalu jelaskan kembali alasanmu.
                </div>
                <div className="flex flex-wrap gap-3">
                  {[...new Set(data.paths.map((p) => p[2]))].sort().map((x) => (
                    <Button
                      key={x}
                      size="sm"
                      aria-pressed={x === remedy}
                      variant={x === remedy ? "accent" : "secondary"}
                      onClick={() => setRemedy(x)}
                    >
                      {x}
                    </Button>
                  ))}
                </div>
                <div role="status">
                  {remedy &&
                    (remedy === row[2] ? "Cocok. " : "Bandingkan lagi. ") +
                      row.join(" → ")}
                </div>
                <Button disabled={remedy !== row[2]} onClick={retry}>
                  Tulis ulang
                </Button>
                <Button
                  variant="soft"
                  size="sm"
                  disabled={reviewed.includes(step)}
                  onClick={() => review([...reviewed, step])}
                >
                  {reviewed.includes(step)
                    ? "Sudah ditinjau · tanpa XP"
                    : "Tandai ditinjau · tanpa XP"}
                </Button>
              </>
            )}
            {passed && (
              <strong role="status">
                Misi selesai · Semua jawaban mandiri tepat.
              </strong>
            )}
            <div className="flex flex-wrap gap-3">
              <Button size="sm" variant="soft" onClick={() => move(step - 1)}>
                Kembali
              </Button>
              {step < data.questions.length - 1 && (
                <Button
                  size="sm"
                  disabled={result?.score !== 2 && !reviewed.includes(step)}
                  onClick={() => move(step + 1)}
                >
                  Soal berikutnya
                </Button>
              )}
              <Ask
                title={e.title}
                concept={data.concept}
                question={question.question}
                answer={safeAnswer(
                  answer,
                  [
                    data.concept,
                    question.question,
                    question.model,
                    question.criteria.flat().join(" "),
                    "hacker yang baik dengan saya karena dan adalah perlu harus",
                  ].join(" "),
                )}
                feedback={result ? question.feedback : ""}
              />
            </div>
          </>
        )}
        <Button size="sm" variant="secondary" onClick={replay}>
          Ulangi misi
        </Button>
      </div>
    </ExerciseShell>
  );
}

export function CyberQuest(props: Props) {
  const [run, setRun] = useState(0);
  const locale = useLocale(),
    m = useMessages();
  return (
    <div lang="id">
      {!props.linkTitle && (
        <>
          {locale === "en" && <p lang="en">{m.lesson.translationMissing}</p>}
          <ScenePlayer data={props.exercise.scene} />
        </>
      )}
      <Quest key={run} {...props} replay={() => setRun(run + 1)} />
    </div>
  );
}
