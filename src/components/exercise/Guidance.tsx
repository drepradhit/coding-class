"use client";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { independent } from "@/lib/parsons";
import type { Exercise } from "@/lib/exercise";
import { AskTutor, Practice } from "../learning/Walkthrough";
import { Rich } from "./Rich";

type Props = {
  exercise: Exercise;
  attempt: string;
  feedback: string;
  misses: number;
  boss: boolean;
};
export function Guidance({
  exercise: e,
  attempt,
  feedback,
  boss,
}: Omit<Props, "misses">) {
  const en = useLocale() === "en",
    m = useMessages();
  const w = e.walk;
  if (!w || e.type === "cyber") return null;
  const t = (id: string, eng: string) => (en ? eng : id);
  const groups = independent[e.id];
  const label =
    e.type === "quiz"
      ? t(
          "Pilih satu dari empat jawaban. Setelah diperiksa, baca alasan di bawah pilihanmu.",
          "Choose one of four options. After checking, read the reason under your choice.",
        )
      : e.type === "fill-blank"
        ? t(
            "Ketik di tiap kotak sesuai nomor baris. Semua kotak harus benar. Perbaiki yang bertanda ×.",
            "Type into each gap on the indicated line. All gaps must match. Revise any marked ×.",
          )
        : e.type === "parsons"
          ? t(
              "Seret gagang titik atau tekan panah naik/turun. Ikuti urutan yang diminta dari atas ke bawah. Posisi tetap kecuali yang ditandai bisa ditukar. Semua baris harus bertanda ✓.",
              "Drag the dotted handle or press the up/down arrows. Follow the requested sequence from top to bottom. Positions are fixed except where marked interchangeable. Every line must show ✓.",
            )
          : t(
              "Edit kode di dalam editor. Pertahankan nama yang diminta. Semua pengujian berikut harus lulus di ",
              "Edit the code in the editor. Keep the required names. All these checks must pass in the ",
            ) + (e.runner === "js" ? "JavaScript Worker." : "HTML sandbox.");
  const cue =
    e.type === "code-challenge"
      ? e.tests[0]!.name
      : e.type === "parsons"
        ? e.lines[0]
        : e.type === "fill-blank"
          ? e.code
              .split("\n")
              .find((l) => l.includes("[["))
              ?.replace(/\[\[\d+\]\]/g, "___")
          : w.action;
  return (
    <div className="mt-2 grid min-w-0 gap-3 text-small [overflow-wrap:anywhere]">
      <div className="border-l-4 border-teal-400 pl-3">
        <strong>{t("Contoh lain", "Worked example")}</strong>
        <div className="font-mono">
          {w.start} → {w.action} → {w.end}
        </div>
      </div>
      <div>
        {label} {t("Tekan", "Press")} <b>{m.exercise.check}</b>.
      </div>
      {e.type === "fill-blank" && (
        <ol className="grid gap-1">
          {e.answers.map(([x], i) => {
            const line = e.code.split("[[" + i + "]]")[0]!.split("\n").length;
            const kind =
              e.id === "c-halo-02"
                ? i
                  ? t("status keluar sukses", "success status")
                  : t("penutup pernyataan printf", "printf terminator")
                : e.track === "uiux"
                  ? t("istilah", "term")
                  : /^[0-9.]+$/.test(x!)
                    ? t("angka", "number")
                    : /^[^a-z0-9]+$/i.test(x!)
                      ? t("simbol", "symbol")
                      : t("nama atau kata kunci", "name or keyword");
            return (
              <li key={i}>
                {m.exercise.blank(i + 1)} · {t("baris", "line")} {line} · {kind}
              </li>
            );
          })}
        </ol>
      )}
      {groups?.map((g) => (
        <span key={g.join()}>
          {t("Posisi yang bisa ditukar", "Interchangeable positions")} ·{" "}
          {g.map((x) => x + 1).join(", ")}
        </span>
      ))}
      {e.type === "code-challenge" && (
        <ul className="list-inside list-disc">
          {e.tests.map((test, i) => (
            <li key={i}>{test.name}</li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <details className="min-w-0 flex-1">
          <summary className="cursor-pointer font-bold">
            {t("Petunjuk bertahap", "Hints")}
          </summary>
          <p>
            {t("Lacak perubahan dari", "Trace the change from")}{" "}
            <code>{w.start}</code> {t("melalui", "through")}{" "}
            <code>{w.action}</code>.
          </p>
          <details>
            <summary className="cursor-pointer">
              {t("Fokus berikutnya", "Where to look")}
            </summary>
            <code>{cue}</code>
            <p>
              <Rich text={e.hint} />
            </p>
          </details>
        </details>
        {!boss && (
          <AskTutor
            title={w.title}
            task={
              e.prompt +
              "\n" +
              (e.type === "quiz"
                ? e.options.map((o) => o.text).join("\n")
                : e.type === "parsons"
                  ? [...e.lines].sort().join("\n")
                  : e.type === "fill-blank"
                    ? e.code
                    : e.starter)
            }
            attempt={attempt}
            feedback={feedback}
          />
        )}
      </div>
    </div>
  );
}
export function Remedial({
  exercise: e,
  misses,
  boss,
}: Pick<Props, "exercise" | "misses" | "boss">) {
  const en = useLocale() === "en";
  const w = e.walk;
  if (!w || e.type === "cyber") return null;
  const t = (id: string, eng: string) => (en ? eng : id);
  const solution =
    e.type === "quiz"
      ? e.options.find((o) => o.correct)!.text
      : e.type === "code-challenge"
        ? e.solution
        : e.type === "parsons"
          ? e.lines.join("\n")
          : e.code.replace(/\[\[(\d+)\]\]/g, (_, i) => e.answers[+i]![0]!);
  return (
    <div className="min-w-0 [overflow-wrap:anywhere] sm:col-start-2">
      <div className="grid gap-2 bg-surface p-3 pixel">
        <strong>
          {t("Latihan perbaikan · tanpa XP", "Practice again · no XP")}
        </strong>
        <Practice w={w} />
        {misses >= 2 && !boss && (
          <details>
            <summary className="cursor-pointer">
              {t("Lihat satu solusi", "Show one solution")}
            </summary>
            <pre className="whitespace-pre-wrap">{solution}</pre>
            <Rich
              text={
                e.type === "quiz"
                  ? e.options.find((o) => o.correct)!.explain
                  : (e.explain ?? w.recap[0]!)
              }
            />
            <p>
              {t(
                "Sekarang pilih masukan yang menghasilkan",
                "Now choose the input that produces",
              )}{" "}
              <code>{w.other}</code>.
            </p>
            <Reverse start={w.start} variant={w.variant} en={en} />
          </details>
        )}
      </div>
    </div>
  );
}
function Reverse({
  start,
  variant,
  en,
}: {
  start: string;
  variant: string;
  en: boolean;
}) {
  const [choice, set] = useState("");
  return (
    <div className="grid gap-2">
      {[start, variant].sort().map((x) => (
        <Button
          size="sm"
          className="h-auto min-h-9 whitespace-normal"
          key={x}
          onClick={() => set(x)}
        >
          {x}
        </Button>
      ))}
      <span role="status">
        {choice &&
          (choice === variant
            ? en
              ? "Correct"
              : "Tepat"
            : en
              ? "Try the other input"
              : "Periksa masukan lain")}
      </span>
    </div>
  );
}
