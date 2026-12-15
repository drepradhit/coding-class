"use client";
import { usePlayback } from "@/components/learning/usePlayback";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Buddy } from "@/components/illustrations/Buddy";
import { stories, type Shot } from "../../../content/cyber/stories";
import { Stage } from "./Stage";

function Comparison({
  shots,
  open,
}: {
  shots: Shot[];
  open: (index: number) => void;
}) {
  const roles = shots[0][1] === "soc";
  return (
    <div className="grid gap-3">
      <h3 className="font-pixel text-h3">
        {roles ? "SOC vs Pentest" : "Bandingkan hasil"}
      </h3>
      {roles ? (
        <table className="w-full table-fixed text-left text-[13px] sm:text-body">
          <thead>
            <tr>
              <th className="w-[23%] py-2">Aspek</th>
              <th className="bg-sky-500 p-2 text-ink">SOC</th>
              <th className="bg-sun-400 p-2">Pentest</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Fokus", "Selidiki alarm", "Uji keamanan"],
              ["Kapan", "Setiap saat", "Sesuai izin"],
              ["Awal", "Login gagal", "Audit resmi"],
              ["Hasil", "Hasil investigasi", "Temuan dan solusi"],
            ].map(([a, b, c]) => (
              <tr className="border-t-2 border-ink align-top" key={a}>
                <th className="py-2 pr-1">{a}</th>
                <td className="bg-page p-2">{b}</td>
                <td className="bg-sun-50 p-2">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <dl className="grid gap-2">
          {shots.map(([name, , , , , point]) => (
            <div
              key={name}
              className="grid grid-cols-[38%_1fr] items-center gap-2 border-l-4 border-teal-400 bg-surface-muted p-3"
            >
              <dt className="font-semibold">{name}</dt>
              <dd>{point}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="text-small">Pilih bagian untuk menontonnya lagi.</p>
      <div className="flex flex-wrap gap-2">
        {shots.map(([name], i) => (
          <Button
            key={name}
            size="sm"
            variant="secondary"
            onClick={() => open(i)}
          >
            {name}
          </Button>
        ))}
      </div>
    </div>
  );
}
const frames = 80;
export function StoryPlayer({
  source,
  exerciseId,
}: {
  source: string;
  exerciseId: string;
}) {
  const shots = stories[source];
  const { frame, stage, running, still, seek, toggle } = usePlayback(
    shots.length * frames,
  );
  const step = Math.floor(frame / frames);
  const shot = shots[step];
  const progress = (frame % frames) / (frames - 1);
  function move(index: number) {
    if (!shot) stage.current?.scrollIntoView({ block: "start" });
    seek(index * frames, still ? undefined : true);
  }
  return (
    <Panel
      tone="sun"
      title="Simulasi offline"
      meta={shot ? `${step + 1} / ${shots.length}` : "Selesai"}
      bodyClassName="grid min-w-0 gap-3 p-3 sm:p-5 text-body [overflow-wrap:anywhere]"
    >
      <div
        ref={stage}
        data-story={source}
        className="grid min-w-0 scroll-mt-44 gap-3"
      >
        {shot ? (
          <>
            <div className="grid min-w-0 gap-2">
              <div className="overflow-hidden pixel">
                <Stage source={source} shot={shot} p={still ? 1 : progress} />
              </div>
              <div className="flex gap-1" aria-hidden="true">
                {shots.map(([name], i) => (
                  <div key={name} className="h-1.5 flex-1 bg-surface-sunken">
                    <div
                      className="h-full bg-teal-500"
                      style={{
                        width:
                          (i < step
                            ? 100
                            : i === step
                              ? still
                                ? 100
                                : progress * 100
                              : 0) + "%",
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div
              className="flex min-h-24 items-center gap-3"
              aria-live="polite"
              aria-atomic="true"
            >
              <span
                className="flex h-16 w-12 shrink-0 justify-center"
                data-avatar
              >
                <Buddy interactive action="idle" className="h-full" />
              </span>
              <div>
                <h3 className="font-pixel text-h3">{shot[0]}</h3>
                <p>{shot[4]}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                aria-label="Adegan sebelumnya"
                disabled={!step}
                onClick={() => move(step - 1)}
              >
                ◀
              </Button>
              <Button size="sm" variant="secondary" onClick={toggle}>
                {running ? "Jeda" : still ? "Putar" : "Lanjutkan"}
              </Button>
              <Button size="sm" className="grow" onClick={() => move(step + 1)}>
                {step === shots.length - 1
                  ? "Bandingkan"
                  : source === "p1-l02"
                    ? "Lihat Pentest →"
                    : "Lanjut →"}
              </Button>
            </div>
          </>
        ) : (
          <Comparison shots={shots} open={move} />
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-ink pt-3">
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            seek(0, true);
          }}
        >
          ↺ Ulangi
        </Button>
        <Button
          size="sm"
          variant={shot ? "soft" : "primary"}
          onClick={() => {
            const target = document.getElementById("practice-" + exerciseId);
            target?.focus({ preventScroll: true });
            target?.scrollIntoView({ block: "start" });
          }}
        >
          Ke latihan ↓
        </Button>
      </div>
    </Panel>
  );
}
