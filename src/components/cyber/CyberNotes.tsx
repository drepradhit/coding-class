"use client";
import { useState } from "react";
import { TRACKS } from "@/lib/tracks";
import { useProgress } from "@/lib/progress/store";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useObservations } from "@/lib/cyber/observations";
import { reference } from "@/lib/cyber/reference";
import type { SceneData } from "@/lib/cyber/schema";
import { Diagram } from "./Diagram";
import { cyber } from "../../../content/exercises/cyber";

const areas = new Map(
  cyber.map(({ scene: s }) => [s.slug.split("/")[0], s.area]),
);
const css =
  "body{max-width:42rem;margin:auto;padding:1rem;color:#1f2040;font:16px/1.55 system-ui;overflow-wrap:anywhere}figure{margin:1rem 0;break-inside:avoid}h2{border-bottom:3px solid;padding:.4rem;background:#ffc93c}h2,h3{break-after:avoid}article+article{break-before:page}svg{width:100%;height:auto}pre{white-space:pre-wrap}";
function notes(s: SceneData, done: boolean) {
  return [
    s.goal,
    s.concept,
    "Contoh · " + s.example,
    ...reference(s.source).flatMap((r) => [
      r.tokens.map(([t, h]) => t + " (" + h + ")").join(" · "),
      "Keluaran simulasi · " + r.output,
    ]),
    ...Object.values(useObservations.getState().rows[s.source] ?? {}),
    "Ingat · " + s.hint,
    "Ringkasan · " + s.options.find((o) => o.correct)!.explain,
    ...s.questions.map((q) =>
      done ? q.question + " — " + q.model + " " + q.feedback : q.question,
    ),
  ];
}
function download(body: string, type: string, ext: string) {
  const href = URL.createObjectURL(
    new Blob([body], { type: type + ";charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = href;
  a.download = "pentest-web-aplication." + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 30000);
}

export function CyberNotes({ area }: { area: string }) {
  const [scope, setScope] = useState(area);
  const { show } = useToast();
  const completed = useProgress((s) => s.completedLessons);
  const done = (s: SceneData) => !!completed["cyber/" + s.slug];
  const list = cyber
    .map((e) => e.scene)
    .filter((s) =>
      scope === "done" ? done(s) : s.slug.startsWith(scope + "/"),
    );
  function html() {
    const doc = document.implementation.createHTMLDocument(TRACKS.cyber.title);
    const meta = doc.createElement("meta");
    meta.name = "viewport";
    meta.content = "width=device-width,initial-scale=1";
    const style = doc.createElement("style");
    style.textContent = css;
    doc.head.append(meta, style);
    doc.documentElement.lang = "id";
    const add = (parent: Element, tag: string, text: string) => {
      const el = doc.createElement(tag);
      el.textContent = text;
      parent.append(el);
      return el;
    };
    add(doc.body, "h1", TRACKS.cyber.title + " · Rekaman simulasi offline");
    for (const s of list) {
      const article = add(doc.body, "article", "");
      add(article, "h2", s.title);
      const [goal, concept, ...rest] = notes(s, done(s));
      add(article, "p", goal);
      add(article, "p", concept);
      for (const path of s.paths) {
        const fig = add(article, "figure", "");
        const svg = Array.from(
          document.querySelectorAll<SVGSVGElement>("[data-print-diagram] svg"),
        ).find((node) => node.getAttribute("aria-label") === path.join(" → "));
        if (svg) fig.append(svg.cloneNode(true));
        add(fig, "figcaption", path.join(" → "));
      }
      rest.forEach((line) => add(article, "p", line));
    }
    return (
      "<!doctype html>" +
      doc.documentElement.outerHTML.replace(
        "<head>",
        '<head><meta charset="utf-8">',
      )
    );
  }
  async function copy() {
    try {
      const text = html();
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([text], { type: "text/html" }),
          "text/plain": new Blob([markdown()], { type: "text/plain" }),
        }),
      ]);
      show("Catatan HTML disalin.");
    } catch {
      show("Izinkan papan klip atau unduh HTML.");
    }
  }
  function markdown() {
    return (
      "# " +
      TRACKS.cyber.title +
      " · Rekaman simulasi offline\n\n" +
      list
        .map((s) =>
          [
            "## " + s.title,
            ...s.paths.map((p) => "- " + p.join(" → ")),
            ...notes(s, done(s)),
          ].join("\n\n"),
        )
        .join("\n\n")
    );
  }
  function print() {
    const win = window.open("", "_blank");
    if (!win) {
      show("Izinkan jendela baru untuk mencetak.");
      return;
    }
    win.document.open();
    win.document.write(html());
    win.document.close();
    win.focus();
    win.print();
  }
  return (
    <Panel
      title="Catatan bergambar"
      tone="sky"
      bodyClassName="grid gap-4 text-body"
    >
      <label className="grid min-w-0 gap-2">
        Pilih isi catatan
        <select
          className="w-full min-w-0 bg-surface p-2 pixel"
          value={scope}
          onChange={(e) => setScope(e.target.value)}
        >
          <option value="done">Materi yang sudah selesai</option>
          {[...areas].map(([slug, title]) => (
            <option value={slug} key={slug}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <div className="text-small">
        {list.length} materi · Pembahasan soal hanya untuk materi selesai.
        Simpan PDF lewat menu cetak untuk dilampirkan ke Apple Notes. Tampilan
        HTML bisa berubah saat ditempel.
      </div>
      <div className="flex flex-wrap gap-3">
        <Button disabled={!list.length} onClick={print}>
          Cetak / PDF
        </Button>
        <Button disabled={!list.length} variant="secondary" onClick={copy}>
          Salin HTML
        </Button>
        <Button
          disabled={!list.length}
          variant="secondary"
          onClick={() => download(html(), "text/html", "html")}
        >
          Unduh HTML
        </Button>
        <Button
          disabled={!list.length}
          variant="secondary"
          onClick={() => download(markdown(), "text/markdown", "md")}
        >
          Markdown
        </Button>
      </div>
      <div hidden data-print-diagram>
        {list.map((s) =>
          s.paths.map((p, i) => <Diagram key={s.source + i} path={p} />),
        )}
      </div>
    </Panel>
  );
}
