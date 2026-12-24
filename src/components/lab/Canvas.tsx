"use client";

import { ArrowCounterClockwise, ArrowDown, ArrowUp, CursorClick, Minus, Plus, Square, TextT, Trash } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { GRID, newLayer, PALETTE, place, PROPS, RADII, resizeText, SIZES, type Color, type Frame, type Kind, type Layer, type Prop } from "@/lib/canvas/engine";
import type { Messages } from "@/lib/i18n/id";
import { cn } from "@/lib/utils";

const ICONS = { box: Square, text: TextT, button: CursorClick };
const MOVES: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const LABEL = 28;
const GAP = 24;

export function show(prop: Prop, value: string | number | boolean, m: Messages["canvas"]) {
  if (prop === "text") return `"${value}"`;
  if (prop === "fill" || prop === "color") return m.colors[value as Color];
  if (prop === "bold") return value ? m.boldOn : m.boldOff;
  return `${value}px`;
}

/** Fits one or two frames into the space the panel leaves. */
function useSpace() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 640, h: 480 });
  useEffect(() => {
    if (!ref.current || typeof ResizeObserver === "undefined") return;
    const seen = new ResizeObserver(([entry]) => setSize({ w: entry!.contentRect.width, h: entry!.contentRect.height }));
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);
  return [ref, size] as const;
}

function look(l: Layer, scale: number) {
  return {
    left: l.x * scale,
    top: l.y * scale,
    width: l.w * scale,
    height: l.h * scale,
    borderRadius: l.radius * scale,
    background: l.kind === "text" ? undefined : PALETTE[l.fill],
    color: PALETTE[l.color],
    fontSize: (l.kind === "button" ? 16 : l.size) * scale,
    fontWeight: l.bold || l.kind === "button" ? 700 : 400,
  };
}
const SHAPE = "absolute flex text-left leading-tight [overflow-wrap:anywhere]";
const inner = (l: Layer) => (l.kind === "button" ? "items-center justify-center text-center" : "items-start");

export function Canvas({
  frame,
  layers,
  target,
  canUndo,
  onChange,
  onUndo,
  onCheck,
  result,
}: {
  frame: Frame;
  layers: Layer[];
  target: Layer[];
  canUndo: boolean;
  /** `keep` is false while a drag goes on, so one drag is one undo. */
  onChange: (layers: Layer[], keep: boolean) => void;
  onUndo: () => void;
  onCheck?: () => void;
  result: ReactNode;
}) {
  const m = useMessages().canvas;
  const [picked, setPicked] = useState<string | null>(null);
  const [sample, setSample] = useState<string | null>(null);
  const [overlay, setOverlay] = useState(false);
  const [peek, setPeek] = useState(false);
  const [space, size] = useSpace();
  // One visit to the text field is one undo, not one per letter.
  const typing = useRef(false);
  const both = size.w >= 520;
  const count = both ? 2 : 1;
  const scale = Math.max(0.25, Math.min((size.w - GAP * (count + 1)) / (frame.w * count), (size.h - LABEL - GAP) / frame.h, 1.5));
  const selected = layers.find((l) => l.id === picked);
  const shown = target.find((l) => l.id === sample);

  const edit = (next: Layer, keep = true) => onChange(layers.map((l) => (l.id === next.id ? next : l)), keep);

  function add(kind: Kind) {
    const n = 1 + Math.max(0, ...layers.map((l) => Number(/^new-(\d+)$/.exec(l.id)?.[1] ?? 0)));
    const made = newLayer(kind, `new-${n}`, `${m.add[kind]} ${n}`, kind === "button" ? m.newButton : m.newText, layers, frame);
    onChange([...layers, made], true);
    setPicked(made.id);
    setPeek(false);
  }
  function remove() {
    onChange(layers.filter((l) => l.id !== picked), true);
    setPicked(null);
  }
  function reorder(by: 1 | -1) {
    const i = layers.findIndex((l) => l.id === picked);
    const next = [...layers];
    [next[i], next[i + by]] = [next[i + by]!, next[i]!];
    onChange(next, true);
  }

  function drag(e: PointerEvent<HTMLElement>, layer: Layer, how: "move" | "size") {
    if (e.button) return;
    e.stopPropagation();
    setPicked(layer.id);
    setSample(null);
    const el = e.currentTarget;
    const { clientX, clientY } = e;
    let kept = false;
    el.setPointerCapture(e.pointerId);
    const move = (ev: globalThis.PointerEvent) => {
      const [dx, dy] = [(ev.clientX - clientX) / scale, (ev.clientY - clientY) / scale];
      if (!kept && Math.hypot(dx, dy) < GRID / 2) return;
      edit(place(layer, frame, how === "move" ? { x: layer.x + dx, y: layer.y + dy } : { w: layer.w + dx, h: layer.h + dy }), !kept);
      kept = true;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("lostpointercapture", () => el.removeEventListener("pointermove", move), { once: true });
  }
  function keys(e: KeyboardEvent, layer: Layer) {
    const by = MOVES[e.key];
    if (by) {
      e.preventDefault();
      const [x, y] = by.map((n) => n * GRID) as [number, number];
      edit(place(layer, frame, e.shiftKey ? { w: layer.w + x, h: layer.h + y } : { x: layer.x + x, y: layer.y + y }));
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      remove();
    }
  }

  const board = (title: string, children: ReactNode) => (
    <div className="flex shrink-0 flex-col" onPointerDown={() => (setPicked(null), setSample(null))}>
      <p className="font-pixel text-body-lg leading-7">{title}</p>
      <div className="relative overflow-hidden outline-[3px] outline-ink" style={{ width: frame.w * scale, height: frame.h * scale, background: PALETTE[frame.fill] }}>
        {children}
      </div>
    </div>
  );
  const mine = board(
    m.mine,
    <>
      {layers.map((l) => {
        const active = l.id === picked;
        return (
          <div
            key={l.id}
            role="button"
            tabIndex={0}
            aria-pressed={active}
            aria-label={`${l.name}, ${m.add[l.kind]}`}
            data-layer={l.id}
            onPointerDown={(e) => drag(e, l, "move")}
            onFocus={() => setPicked(l.id)}
            onKeyDown={(e) => keys(e, l)}
            className={cn(SHAPE, inner(l), "cursor-move touch-none select-none", active ? "z-10 outline-3 outline-sky-500" : "hover:outline-2 hover:outline-sky-500")}
            style={look(l, scale)}
          >
            {l.kind !== "box" && l.text}
            {active && <span aria-hidden="true" onPointerDown={(e) => drag(e, l, "size")} className="absolute -right-2 -bottom-2 size-5 cursor-nwse-resize touch-none border-2 border-surface bg-sky-500" />}
          </div>
        );
      })}
      {overlay &&
        target.map((l) => (
          <div key={l.id} aria-hidden="true" className={cn(SHAPE, inner(l), "pointer-events-none z-20 opacity-40 outline-2 outline-coral-500 outline-dashed")} style={look(l, scale)}>
            {l.kind !== "box" && l.text}
          </div>
        ))}
    </>,
  );
  const example = board(
    m.example,
    target.map((l) => (
      <button
        key={l.id}
        type="button"
        aria-pressed={l.id === sample}
        aria-label={`${m.example}: ${l.name}`}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => (setSample(l.id), setPicked(null))}
        className={cn(SHAPE, inner(l), "cursor-help", l.id === sample ? "z-10 outline-3 outline-coral-500" : "hover:outline-2 hover:outline-coral-500")}
        style={look(l, scale)}
      >
        {l.kind !== "box" && l.text}
      </button>
    )),
  );

  const has = (p: Prop) => selected && (PROPS[selected.kind].includes(p) || p === "w" || p === "h");
  const toggle = "inline-flex min-h-9 cursor-pointer items-center gap-2 px-2 text-small max-md:min-h-11";
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div role="toolbar" aria-label={m.tools} className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-b-[3px] border-ink px-2 py-2">
        {(Object.keys(ICONS) as Kind[]).map((kind) => {
          const Icon = ICONS[kind];
          return (
            <Button key={kind} size="sm" variant="secondary" className="px-2.5" onClick={() => add(kind)}>
              <Icon weight="bold" size={16} aria-hidden="true" /> {m.add[kind]}
            </Button>
          );
        })}
        <button type="button" onClick={onUndo} disabled={!canUndo} aria-label={m.undo} title={m.undo} className="grid size-9 cursor-pointer place-items-center hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40 max-md:size-11">
          <ArrowCounterClockwise weight="bold" size={20} aria-hidden="true" />
        </button>
        <label className={toggle}>
          <input type="checkbox" checked={overlay} onChange={(e) => setOverlay(e.target.checked)} className="size-4 accent-teal-700" /> {m.overlay}
        </label>
        {!both && (
          <label className={toggle}>
            <input type="checkbox" checked={peek} onChange={(e) => setPeek(e.target.checked)} className="size-4 accent-teal-700" /> {m.peek}
          </label>
        )}
        {onCheck && (
          <Button size="sm" className="ml-auto" onClick={onCheck}>
            {m.check}
          </Button>
        )}
      </div>
      <div ref={space} className="min-h-0 flex-1 overflow-hidden bg-surface-sunken">
        <div className="flex h-full items-start justify-center pt-2" style={{ gap: GAP }}>
          {(both || !peek) && mine}
          {(both || peek) && example}
        </div>
      </div>
      <div role="status" className="max-h-[30%] shrink-0 overflow-y-auto">
        {result}
      </div>
      <div className="max-h-[42%] shrink-0 max-md:max-h-[32%] overflow-y-auto border-t-[3px] border-ink p-3">
        {layers.length > 0 && (
          <div role="group" aria-label={m.layers} className="mb-3 flex gap-2 overflow-x-auto pb-1">
            {layers.map((l) => (
              <button key={l.id} type="button" aria-pressed={l.id === picked} onClick={() => (setPicked(l.id), setSample(null))} className={cn("min-h-9 shrink-0 cursor-pointer border-2 border-ink px-2 text-small max-md:min-h-11", l.id === picked && "bg-sky-500 text-on-accent")}>
                {l.name}
              </button>
            ))}
          </div>
        )}
        {shown ? (
          <p className="text-small">
            <b>
              {m.example}: {shown.name}
            </b>
            {" · "}
            {PROPS[shown.kind].map((p) => `${m.props[p]} ${show(p, shown[p], m)}`).join(" · ")}
          </p>
        ) : selected ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-small sm:grid-cols-4">
            {has("text") && (
              <label className="col-span-full flex flex-col gap-1">
                <span className="first-letter:uppercase">{m.props.text}</span>
                <input value={selected.text} onFocus={() => (typing.current = false)} onChange={(e) => (edit({ ...selected, text: e.target.value }, !typing.current), (typing.current = true))} className="min-h-10 w-full border-2 border-ink bg-surface px-2 text-body" />
              </label>
            )}
            {(["x", "y", "w", "h"] as const).map((p) => (
              <Stepper key={p} label={m.props[p]} value={`${selected[p]}`} onStep={(by) => edit(place(selected, frame, { [p]: selected[p] + by * GRID }))} />
            ))}
            {has("size") && <Stepper label={m.props.size} value={`${selected.size}`} onStep={(by) => edit(resizeText(selected, step(SIZES, selected.size, by), frame))} />}
            {has("radius") && <Stepper label={m.props.radius} value={`${selected.radius}`} onStep={(by) => edit({ ...selected, radius: step(RADII, selected.radius, by) })} />}
            {has("bold") && (
              <label className="flex min-h-11 items-center gap-2 self-end">
                <input type="checkbox" checked={selected.bold} onChange={(e) => edit({ ...selected, bold: e.target.checked })} className="size-5 accent-teal-700" />
                <span className="first-letter:uppercase">{m.boldOn}</span>
              </label>
            )}
            {has("fill") && <Swatches label={m.props.fill} value={selected.fill} names={m.colors} onPick={(fill) => edit({ ...selected, fill })} />}
            {has("color") && <Swatches label={m.props.color} value={selected.color} names={m.colors} onPick={(color) => edit({ ...selected, color })} />}
            <div className="col-span-full flex flex-wrap gap-2">
              <Button size="sm" variant="soft" disabled={layers.at(-1) === selected} onClick={() => reorder(1)}>
                <ArrowUp weight="bold" size={16} aria-hidden="true" /> {m.front}
              </Button>
              <Button size="sm" variant="soft" disabled={layers[0] === selected} onClick={() => reorder(-1)}>
                <ArrowDown weight="bold" size={16} aria-hidden="true" /> {m.back}
              </Button>
              <Button size="sm" variant="secondary" onClick={remove}>
                <Trash weight="bold" size={16} aria-hidden="true" /> {m.remove}
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-small text-secondary">{m.pick}</p>
        )}
      </div>
    </div>
  );
}

const step = (list: number[], now: number, by: number) => list[Math.min(list.length - 1, Math.max(0, list.indexOf(now) + by))]!;

function Stepper({ label, value, onStep }: { label: string; value: string; onStep: (by: 1 | -1) => void }) {
  const m = useMessages().canvas;
  const button = "grid size-9 shrink-0 cursor-pointer place-items-center border-2 border-ink bg-surface hover:bg-surface-muted max-md:size-11";
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-1">
      <span className="first-letter:uppercase">{label}</span>
      <span className="flex items-center">
        <button type="button" aria-label={m.less(label)} onClick={() => onStep(-1)} className={button}>
          <Minus weight="bold" size={16} aria-hidden="true" />
        </button>
        <output className="min-w-10 flex-1 text-center font-mono">{value}</output>
        <button type="button" aria-label={m.more(label)} onClick={() => onStep(1)} className={button}>
          <Plus weight="bold" size={16} aria-hidden="true" />
        </button>
      </span>
    </div>
  );
}

function Swatches({ label, value, names, onPick }: { label: string; value: Color; names: Record<Color, string>; onPick: (c: Color) => void }) {
  return (
    <div role="group" aria-label={label} className="col-span-full flex flex-col gap-1">
      <span>
        <span className="inline-block first-letter:uppercase">{label}</span>: <b>{names[value]}</b>
      </span>
      <span className="flex flex-wrap gap-1.5">
        {(Object.keys(PALETTE) as Color[]).map((c) => (
          <button key={c} type="button" aria-label={names[c]} title={names[c]} aria-pressed={c === value} onClick={() => onPick(c)} className={cn("size-8 cursor-pointer border-2 border-ink max-md:size-11", c === value && "outline-3 outline-offset-1 outline-sky-500")} style={{ background: PALETTE[c] }} />
        ))}
      </span>
    </div>
  );
}
