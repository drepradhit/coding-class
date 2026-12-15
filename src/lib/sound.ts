"use client";

const MUTE_KEY = "cc-muted";

export function isMuted() {
  try {
    return localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

const listeners = new Set<() => void>();
export function subscribeMuted(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function setMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {}
  for (const cb of listeners) cb();
}

let ctx: AudioContext | null = null;
function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx ??= new Ctor();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function note(ac: AudioContext, freq: number, start: number, dur: number, type: OscillatorType = "square") {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + start;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.14, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

const SEQUENCES: Record<string, [freq: number, at: number, dur: number][]> = {
  correct: [[523, 0, 0.1], [659, 0.08, 0.1], [784, 0.16, 0.16]],
  coin: [[988, 0, 0.07], [1319, 0.07, 0.12]],
  jump: [[523, 0, 0.06], [784, 0.05, 0.08]],
  wrong: [[196, 0, 0.18], [147, 0.1, 0.2]],
  levelup: [[523, 0, 0.1], [659, 0.1, 0.1], [784, 0.2, 0.1], [1047, 0.3, 0.22]],
  tick: [[1175, 0, 0.03]],
  reelStop: [[330, 0, 0.08], [220, 0.04, 0.1]],
  jackpot: [[659, 0, 0.09], [784, 0.09, 0.09], [988, 0.18, 0.09], [1319, 0.27, 0.12], [1047, 0.4, 0.2]],
};

export type SoundName = keyof typeof SEQUENCES;

export function playSound(name: SoundName) {
  if (isMuted()) return;
  const ac = audio();
  if (!ac) return;
  const type: OscillatorType = name === "wrong" ? "triangle" : "square";
  for (const [freq, at, dur] of SEQUENCES[name]!) note(ac, freq, at, dur, type);
}
