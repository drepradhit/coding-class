"use client";

import { ArrowCounterClockwise, Shuffle } from "@phosphor-icons/react";
import { useState } from "react";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Sprite } from "@/components/illustrations/Sprite";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Panel } from "@/components/ui/Panel";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { COLORS, DEFAULT_AVATAR, HAIR_COLORS, OPTIONS, randomAvatar, SKINS, type Avatar } from "@/lib/avatar";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";

const MOVES: { action: BuddyAction; label: string }[] = [
  { action: "wave", label: "Lambai" },
  { action: "ready", label: "Mulai" },
  { action: "happy", label: "Benar" },
  { action: "sad", label: "Salah" },
  { action: "victory", label: "Menang" },
  { action: "carry", label: "Jalan" },
];

const COLOR_LABEL: Record<keyof typeof COLORS, string> = {
  hijau: "Hijau",
  merah: "Merah",
  kuning: "Kuning",
  biru: "Biru",
  ungu: "Ungu",
  pink: "Pink",
  cokelat: "Cokelat",
  hitam: "Hitam",
  putih: "Putih",
};

const SHORT_HAIR = new Set<Avatar["hair"]>(["pendek", "jabrik"]);

/** Character creator. Every change saves right away (with the rest of your progress, in this browser). */
export function AvatarEditor() {
  const avatar = useProgress((s) => s.avatar);
  const setAvatar = useProgress((s) => s.setAvatar);
  const name = useProgress((s) => s.displayName);
  const setName = useProgress((s) => s.setDisplayName);
  const [move, setMove] = useState<BuddyAction>("idle");
  // Restarts the preview animation when the same move is picked twice.
  const [take, setTake] = useState(0);
  const set = <K extends keyof Avatar>(k: K, v: Avatar[K]) => setAvatar({ ...avatar, [k]: v });

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
      <div className="flex flex-col gap-4 lg:sticky lg:top-24">
        <div className="pixel relative isolate flex h-72 flex-col justify-end overflow-hidden bg-page">
          <PixelIcon name="cloud" size={64} className="absolute top-5 right-5 -z-10" />
          <PixelIcon name="cloud" size={40} className="absolute top-16 left-6 -z-10 opacity-80" />
          <div className="flex justify-center">
            <Buddy key={take} action={move} interactive className="h-44" />
          </div>
          <div aria-hidden="true" className="h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
        </div>
        <div role="group" aria-label="Coba gerakan" className="flex flex-wrap gap-2">
          {MOVES.map((m) => (
            <button
              key={m.action}
              type="button"
              aria-pressed={move === m.action}
              onClick={() => {
                setMove(m.action);
                setTake((t) => t + 1);
              }}
              className={cn(
                "pixel-btn h-9 cursor-pointer px-3 font-pixel text-body-lg",
                move === m.action ? "bg-ink text-on-dark" : "bg-surface text-ink hover:bg-surface-muted",
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
        <label className="flex flex-col gap-1.5">
          <span className="font-pixel text-body-lg">Nama karakter</span>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Pelajar" maxLength={40} autoComplete="nickname" />
        </label>
        <div className="flex flex-wrap gap-3">
          <Button variant="accent" onClick={() => setAvatar(randomAvatar())}>
            <Shuffle weight="bold" aria-hidden="true" /> Acak
          </Button>
          <Button variant="secondary" onClick={() => setAvatar(DEFAULT_AVATAR)}>
            <ArrowCounterClockwise weight="bold" aria-hidden="true" /> Kembali ke Bit
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <Part id="tipe" title="Tipe">
          <Choices
            avatar={avatar}
            part="gender"
            onPick={(gender) =>
              setAvatar({
                ...avatar,
                gender,
                // Switching type also suggests a fitting haircut; any hair can still be picked after.
                hair: gender === "cewe" ? (SHORT_HAIR.has(avatar.hair) ? "panjang" : avatar.hair) : SHORT_HAIR.has(avatar.hair) ? avatar.hair : "pendek",
              })
            }
          />
        </Part>
        <Part id="kulit" title="Warna kulit">
          <Swatches label="Warna kulit" quiet value={avatar.skin} options={Object.entries(SKINS).map(([k, v]) => [k, v[0], OPTIONS.skin[k as keyof typeof SKINS]])} onPick={(v) => set("skin", v as Avatar["skin"])} />
        </Part>
        <Part id="rambut" title="Rambut">
          <Choices avatar={{ ...avatar, hat: "none" }} part="hair" onPick={(v) => set("hair", v)} />
          <Swatches
            label="Warna rambut"
            value={avatar.hairColor}
            options={Object.entries(HAIR_COLORS).map(([k, v]) => [k, v, OPTIONS.hairColor[k as keyof typeof HAIR_COLORS]])}
            onPick={(v) => set("hairColor", v as Avatar["hairColor"])}
          />
        </Part>
        <Part id="topi" title="Topi">
          <Choices avatar={avatar} part="hat" onPick={(v) => set("hat", v)} />
          {avatar.hat !== "none" && avatar.hat !== "crown" && <ColorRow label="Warna topi" value={avatar.hatColor} onPick={(v) => set("hatColor", v)} />}
        </Part>
        <Part id="baju" title="Baju">
          <Choices avatar={avatar} part="shirt" onPick={(v) => set("shirt", v)} />
          <ColorRow label="Warna baju" value={avatar.shirtColor} onPick={(v) => set("shirtColor", v)} />
        </Part>
        <Part id="celana" title="Celana">
          <Choices avatar={avatar} part="pants" onPick={(v) => set("pants", v)} />
          <ColorRow label="Warna celana" value={avatar.pantsColor} onPick={(v) => set("pantsColor", v)} />
        </Part>
        <Part id="sepatu" title="Sepatu">
          <Choices avatar={avatar} part="shoes" onPick={(v) => set("shoes", v)} />
          <ColorRow label="Warna sepatu" value={avatar.shoesColor} onPick={(v) => set("shoesColor", v)} />
        </Part>
      </div>
    </div>
  );
}

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <Panel as="section" title={<h2 id={`part-${id}`}>{title}</h2>} aria-labelledby={`part-${id}`} tone="sun" bodyClassName="flex flex-col gap-4">
      {children}
    </Panel>
  );
}

type ChoicePart = "gender" | "hair" | "hat" | "shirt" | "pants" | "shoes";
const PART_LABEL: Record<ChoicePart, string> = { gender: "tipe", hair: "gaya rambut", hat: "topi", shirt: "baju", pants: "celana", shoes: "sepatu" };

/** Style picker: each choice previews your own character wearing it. */
function Choices<P extends ChoicePart>({ avatar, part, onPick }: { avatar: Avatar; part: P; onPick: (v: Avatar[P]) => void }) {
  const labels = OPTIONS[part] as Record<Avatar[P], string>;
  return (
    <div role="group" aria-label={`Pilih ${PART_LABEL[part]}`} className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-3">
      {(Object.keys(labels) as Avatar[P][]).map((v) => {
        const on = avatar[part] === v;
        return (
          <button
            key={v}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(v)}
            className={cn(
              "pixel-btn flex cursor-pointer flex-col items-center gap-1 px-2 pt-3 pb-2 font-pixel text-body transition-colors",
              on ? "bg-sun-400 text-ink" : "bg-surface text-ink hover:bg-surface-muted",
            )}
          >
            <Sprite avatar={{ ...avatar, [part]: v }} className="h-14 w-auto" />
            {labels[v]}
          </button>
        );
      })}
    </div>
  );
}

function ColorRow<V extends keyof typeof COLORS>({ label, value, onPick }: { label: string; value: V; onPick: (v: V) => void }) {
  return <Swatches label={label} value={value} options={Object.entries(COLORS).map(([k, v]) => [k, v[0], COLOR_LABEL[k as V]])} onPick={(v) => onPick(v as V)} />;
}

function Swatches({
  label,
  quiet,
  value,
  options,
  onPick,
}: {
  label: string;
  /** Hide the visible label when the panel title already says it. */
  quiet?: boolean;
  value: string;
  options: [string, string, string][];
  onPick: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className={cn("font-pixel text-body-lg text-secondary", quiet && "sr-only")}>{label}</p>
      <div role="group" aria-label={label} className="flex flex-wrap gap-3">
        {options.map(([k, css, name]) => (
          <button
            key={k}
            type="button"
            aria-pressed={value === k}
            aria-label={name}
            title={name}
            onClick={() => onPick(k)}
            className={cn("pixel-btn size-10 cursor-pointer", value === k && "outline-3 outline-offset-4 outline-ink")}
            style={{ backgroundColor: css }}
          />
        ))}
      </div>
    </div>
  );
}
