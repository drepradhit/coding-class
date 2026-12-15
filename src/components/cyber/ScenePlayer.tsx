"use client";
import { useState } from "react";
import { StoryPlayer } from "./StoryPlayer";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useObservations } from "@/lib/cyber/observations";
import { reference } from "@/lib/cyber/reference";
import type { SceneData } from "@/lib/cyber/schema";
import { Diagram } from "./Diagram";
import { Evidence } from "./Evidence";
import { Ask } from "./Ask";

function Command({ record }: { record: ReturnType<typeof reference>[number] }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2 bg-ink p-3 font-mono text-small pixel">
        {record.tokens.map(([token], i) => (
          <button
            key={i}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="cursor-pointer px-1 text-left text-white aria-pressed:bg-sun-400 aria-pressed:text-ink"
          >
            {token}
          </button>
        ))}
      </div>
      <div role="status">
        <strong>{record.tokens[index][0]}</strong> — {record.tokens[index][1]}
      </div>
      <div>
        Rekaman simulasi ·{" "}
        <mark className="bg-sun-50 font-mono text-ink">{record.output}</mark>
      </div>
    </div>
  );
}

export function ScenePlayer({
  data,
  exerciseId,
}: {
  data: SceneData;
  exerciseId: string;
}) {
  const [at, setAt] = useState(0);
  const [guess, setGuess] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [observed, record] = useState("");
  const { paths, concept, title } = data;
  const row = paths[at];
  const results = [...new Set(paths.map((p) => p[2]))].sort();
  const show = at === 0 || revealed;
  function move(n: number) {
    record("");
    setAt(n);
    setRevealed(false);
    setGuess("");
  }
  const records = reference(data.source);
  return (
    <div className="grid min-w-0 gap-4">
      <StoryPlayer
        key={exerciseId}
        source={data.source}
        exerciseId={exerciseId}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Ask title={title} concept={concept} question={paths[0].join(" → ")} />
        <span className="text-small">Salin pertanyaan tentang materi ini.</span>
      </div>
      <details className="min-w-0">
        <summary className="cursor-pointer py-2 font-semibold">
          Eksplorasi · diagram, prediksi dan rekaman
        </summary>
        <Panel
          tone="sun"
          title={at === 0 ? "Contoh terbimbing" : "Prediksi hasil"}
          meta={`${at + 1} / ${paths.length}`}
          bodyClassName="grid gap-4 text-body [overflow-wrap:anywhere]"
        >
          <p>
            Pilih kondisi untuk melihat contohnya. Coba kondisi lain untuk
            menebak hasil sebelum membuka rekaman.
          </p>
          <div
            className="flex flex-wrap gap-3"
            role="group"
            aria-label="Kondisi simulasi"
          >
            {paths.map(([name, condition], i) => (
              <Button
                key={i}
                size="sm"
                aria-pressed={at === i}
                variant={at === i ? "accent" : "secondary"}
                onClick={() => move(i)}
              >
                {paths.some(([other], j) => i !== j && other === name)
                  ? name + " · " + condition
                  : name}
              </Button>
            ))}
          </div>
          <figure className="bg-page pixel">
            <Diagram path={row} hidden={!show} />
            <figcaption
              className="border-t-[3px] border-ink bg-surface-muted p-3 text-small"
              aria-live="polite"
            >
              {at === 0 ? (
                <>
                  <strong>Contoh · </strong>
                  {row.join(" → ")}. {data.example}
                </>
              ) : show ? (
                <>
                  <strong>
                    {guess === row[2] ? "Prediksi cocok." : "Prediksi berbeda."}
                  </strong>{" "}
                  Kamu memilih {guess}. Rekaman simulasi menunjukkan{" "}
                  {row.join(" → ")}. {data.example}
                </>
              ) : (
                <>
                  Apa hasil untuk <strong>{row[0]}</strong> setelah tahap{" "}
                  <strong>{row[1]}</strong>?
                </>
              )}
            </figcaption>
          </figure>
          {revealed && (
            <label className="grid gap-2">
              Pilih hasil yang kamu lihat di rekaman. Bandingkan dengan
              prediksimu untuk meninjau pemahamanmu tanpa XP. Pilihanmu masuk
              catatan sampai halaman dimuat ulang.
              <select
                aria-label="Observasi"
                className="min-w-0 bg-surface p-2 pixel"
                value={observed}
                onChange={(e) => {
                  record(e.target.value);
                  useObservations
                    .getState()
                    .record(data, at, guess, e.target.value);
                }}
              >
                <option value="">Pilih hasil rekaman</option>
                {results.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
              <span role="status">
                {observed &&
                  (observed === row[2]
                    ? "Observasi sesuai. " + data.example
                    : "Baca kembali label terakhir, lalu pilih hasil yang sama.")}
              </span>
            </label>
          )}
          {show && <Evidence data={data} at={at} />}
          {show && (
            <details className="text-small">
              <summary className="cursor-pointer font-semibold">
                Baca konsep lengkap
              </summary>
              <div className="grid gap-2 pt-2">
                {concept.split(/(?<=\.) (?=[A-Z])/).map((line, i) => (
                  <div key={i} className="border-l-4 border-teal-400 pl-3">
                    {line}
                  </div>
                ))}
              </div>
            </details>
          )}
          {!show ? (
            <>
              <div>
                Pilih satu hasil lalu tekan <b>Buka rekaman</b> untuk
                membandingkan prediksimu dengan hasil simulasi offline.
              </div>
              <div
                role="group"
                aria-label="Prediksi"
                className="flex flex-wrap gap-3"
              >
                {results.map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    aria-pressed={guess === s}
                    variant={guess === s ? "accent" : "secondary"}
                    onClick={() => setGuess(s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
              <Button disabled={!guess} onClick={() => setRevealed(true)}>
                Buka rekaman
              </Button>
            </>
          ) : (
            <div className="text-small text-secondary">
              Pilih kondisi lain di atas diagram untuk memprediksi hasilnya.
              Rekaman ini simulasi offline. Tidak ada koneksi atau perintah yang
              dijalankan.
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <Button
              size="sm"
              variant="soft"
              disabled={!at}
              onClick={() => move(at - 1)}
            >
              Kembali
            </Button>
            <Button
              size="sm"
              disabled={!show || at === paths.length - 1}
              onClick={() => move(at + 1)}
            >
              Prediksi berikutnya
            </Button>
            <Button size="sm" variant="secondary" onClick={() => move(0)}>
              Ulangi diagram
            </Button>
            <Ask
              title={title}
              concept={concept}
              question={row.slice(0, show ? 3 : 2).join(" → ")}
              answer={guess}
            />
          </div>
          {records.length > 0 && (
            <div className="grid gap-4 border-t-2 border-ink pt-4">
              <strong>Referensi perintah · simulasi offline</strong>
              <div>
                Klik tiap bagian perintah untuk membaca fungsinya. Baris yang
                disorot menunjukkan contoh keluaran.
              </div>
              {records.map((r, i) => (
                <Command key={i} record={r} />
              ))}
            </div>
          )}
        </Panel>
      </details>
    </div>
  );
}
