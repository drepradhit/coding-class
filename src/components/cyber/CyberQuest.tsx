"use client";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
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
import { practice } from "../../../content/cyber/practice";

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
  const [written, setWritten] = useState(false);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [modes, setModes] = useState<Record<number, boolean>>({});
  const anchor = useRef<HTMLDivElement>(null);
  const { report, scope, misses, mood } = useExerciseFeedback(e.id, e.xp);
  const hydrated = useHydrated();
  const option = choice === undefined ? undefined : data.options[choice];
  const question = data.questions[step];
  const answer = answers[step] ?? "";
  const result = grades[step];
  const passed =
    grades.filter((g) => g?.score === 2).length === data.questions.length;
  const [alternative, clue] = practice[data.source][step] ?? [];
  const typing = modes[step] ?? written;
  const pick = picks[step];
  const options = question ? [question.model, alternative] : [];
  // Stable order on revisit, varied across questions.
  if (
    question &&
    [...question.question].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 2
  )
    options.reverse();
  function move(n: number) {
    // A deferred focus can steal Space/Enter from a quickly selected answer.
    anchor.current?.focus({ preventScroll: true });
    setStep(n);
    requestAnimationFrame(() => {
      anchor.current?.scrollIntoView({ block: "start" });
    });
  }
  function assess(next: Grade) {
    setModes({ ...modes, [step]: typing });
    const scores = [...grades];
    scores[step] = next;
    setGrades(scores);
    if (
      next.score === 2 &&
      scores.filter((g) => g?.score === 2).length === data.questions.length
    )
      report(true);
  }
  function edit(mode: boolean) {
    setGrades(grades.map((v, i) => (i === step ? undefined : v)));
    setWritten(mode);
    setModes({ ...modes, [step]: mode });
    setPicks({ ...picks, [step]: "" });
  }
  return (
    <div
      ref={anchor}
      tabIndex={-1}
      id={"practice-" + e.id}
      className="scroll-mt-44 outline-none"
      role="group"
      aria-label={step < 0 ? data.title : question.question}
    >
      <ExerciseShell
        id={e.id}
        track={e.track}
        title={
          step < 0
            ? "Pemanasan · " + data.title
            : `Soal ${step + 1} dari ${data.questions.length}`
        }
        type={e.type}
        prompt={
          step < 0
            ? started
              ? data.situation + ". " + data.prompt
              : data.goal
            : question.question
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
          className="grid min-w-0 gap-3 text-body [overflow-wrap:anywhere] sm:col-start-2 [&_button]:scroll-mt-44 [&_button]:scroll-mb-44"
        >
          {step < 0 ? (
            <>
              {!started ? (
                <>
                  <p>
                    Tekan <b>Mulai latihan</b> untuk mencoba satu kasus. Setelah
                    itu ada {data.questions.length} soal. Kamu bisa memilih
                    jawaban atau mengetik sendiri.
                  </p>
                  <Button
                    disabled={!hydrated}
                    onClick={() => {
                      start(true);
                      move(-1);
                    }}
                  >
                    Mulai latihan
                  </Button>
                </>
              ) : (
                <>
                  {!checked && (
                    <p>
                      Pilih satu jawaban, lalu tekan <b>Periksa jawaban</b>{" "}
                      untuk melihat alasannya.
                    </p>
                  )}
                  <div
                    role="group"
                    aria-label={data.prompt}
                    className="grid gap-3"
                  >
                    {data.options.map((o, i) => (
                      <button
                        key={o.text}
                        type="button"
                        disabled={checked}
                        aria-pressed={choice === i}
                        className="pixel-btn cursor-pointer bg-surface px-4 py-3 text-left text-body font-semibold disabled:cursor-default aria-pressed:bg-sun-400 aria-pressed:outline-2 aria-pressed:outline-offset-4"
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
                        <strong>
                          → {option.correct ? "Benar" : "Belum tepat"}
                        </strong>{" "}
                        · {option.explain}
                      </div>
                    )}
                  </div>
                  {checked &&
                    (option?.correct ? (
                      <Button onClick={() => move(0)}>Lanjut ke soal 1</Button>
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
              )}
            </>
          ) : (
            <>
              <div
                aria-label={
                  grades.filter((g) => g?.score === 2).length + " soal benar"
                }
                role="img"
                className="flex gap-2"
              >
                {data.questions.map((q, i) => (
                  <span
                    key={i}
                    className={`h-2 flex-1 ${grades[i]?.score === 2 ? "bg-teal-400" : i === step ? "bg-sun-400" : "bg-surface-sunken"}`}
                  />
                ))}
              </div>
              {typing ? (
                <>
                  {!result && (
                    <p>
                      {question.criteria.length === 1
                        ? "Ketik satu istilah atau jawaban singkat."
                        : "Ketik kesimpulan dan alasan dalam satu kalimat."}{" "}
                      Tekan <b>Nilai jawaban</b> untuk melihat skor.
                    </p>
                  )}
                  <textarea
                    aria-label={question.question}
                    className="min-h-24 w-full bg-surface p-3 text-body pixel"
                    maxLength={600}
                    value={answer}
                    disabled={!!result}
                    onChange={(e) =>
                      setAnswers({ ...answers, [step]: e.target.value })
                    }
                  />
                  {!result && (
                    <Button
                      disabled={!answer.trim()}
                      onClick={() => assess(grade(question, answer))}
                    >
                      Nilai jawaban
                    </Button>
                  )}
                </>
              ) : (
                <>
                  {!result && (
                    <p>Pilih satu jawaban untuk langsung melihat alasannya.</p>
                  )}
                  <div
                    role="group"
                    aria-label={question.question}
                    className="grid gap-3"
                  >
                    {options.map((text, i) => (
                      <button
                        key={text}
                        type="button"
                        aria-pressed={pick === text}
                        disabled={result?.score === 2}
                        className={`flex cursor-pointer items-start gap-3 p-3 text-left pixel disabled:cursor-default ${pick === text ? (result?.score === 2 ? "bg-teal-50" : "bg-coral-50") : "bg-surface enabled:hover:bg-surface-muted"}`}
                        onClick={() => {
                          setPicks({ ...picks, [step]: text });
                          assess(
                            text === question.model
                              ? { score: 2, message: "Tepat" }
                              : { score: 0, message: "Belum tepat" },
                          );
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="font-pixel font-bold"
                        >
                          {pick === text
                            ? result?.score === 2
                              ? "✓"
                              : "✕"
                            : i === 0
                              ? "A"
                              : "B"}
                        </span>
                        <span className="font-semibold">{text}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
              <div role="status" aria-live="polite">
                {result && (
                  <div
                    className={`grid gap-2 p-3 pixel ${result.score === 2 ? "bg-teal-50" : "bg-sun-50"}`}
                  >
                    <strong>
                      {typing
                        ? (result.score === "needs_review"
                            ? "Perlu ditinjau"
                            : result.score + " / 2") + " · "
                        : ""}
                      {result.message}
                    </strong>
                    <p>{clue}</p>
                    {!typing && result.score !== 2 && (
                      <b>Coba pilih lagi di atas.</b>
                    )}
                    {typing && <div>Contoh jawaban · {question.model}</div>}
                  </div>
                )}
              </div>
              {typing && result && result.score !== 2 && (
                <>
                  <Button
                    onClick={() => {
                      // Enable the field before focusing it in this same click.
                      flushSync(() => edit(true));
                      anchor.current?.querySelector("textarea")?.focus();
                    }}
                  >
                    Perbaiki jawaban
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
                  Misi selesai · Semua soal terjawab dengan tepat.
                </strong>
              )}
              {step < data.questions.length - 1 &&
                (result?.score === 2 || reviewed.includes(step)) && (
                  <Button onClick={() => move(step + 1)}>
                    Soal berikutnya
                  </Button>
                )}
              {step === data.questions.length - 1 &&
                !passed &&
                result?.score === 2 && (
                  <Button
                    onClick={() =>
                      move(
                        data.questions.findIndex(
                          (_, i) => grades[i]?.score !== 2,
                        ),
                      )
                    }
                  >
                    Kembali ke soal yang belum tuntas
                  </Button>
                )}
              <div className="flex flex-wrap gap-3">
                {result?.score !== 2 && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => edit(!typing)}
                  >
                    {typing ? "Pakai pilihan" : "Ketik sendiri"}
                  </Button>
                )}
                <Button size="sm" variant="soft" onClick={() => move(step - 1)}>
                  Kembali
                </Button>
                <Ask
                  title={e.title}
                  concept={data.concept}
                  question={question.question}
                  answer={
                    !typing
                      ? pick
                      : safeAnswer(
                          answer,
                          [
                            data.concept,
                            question.question,
                            question.model,
                            question.criteria.flat().join(" "),
                            "hacker yang baik dengan saya karena dan adalah perlu harus",
                          ].join(" "),
                        )
                  }
                  feedback={result ? clue : ""}
                />
              </div>
            </>
          )}
          {started && (
            <Button size="sm" variant="ghost" onClick={replay}>
              Ulangi misi
            </Button>
          )}
        </div>
      </ExerciseShell>
    </div>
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
          <ScenePlayer
            data={props.exercise.scene}
            exerciseId={props.exercise.id}
          />
        </>
      )}
      <Quest key={run} {...props} replay={() => setRun(run + 1)} />
    </div>
  );
}
