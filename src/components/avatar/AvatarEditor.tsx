"use client";

import { ArrowCounterClockwise, LockSimple, Shuffle, SignIn } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Sprite } from "@/components/illustrations/Sprite";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Panel } from "@/components/ui/Panel";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useSession } from "@/lib/auth/client";
import { COLORS, DEFAULT_AVATAR, HAIR_COLORS, randomAvatar, SKINS, TEMPLATES, type Avatar, type TemplateId } from "@/lib/avatar";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp } from "@/lib/progress/xp";
import { cn } from "@/lib/utils";

const MOVES: BuddyAction[] = ["wave", "ready", "happy", "sad", "victory", "carry"];

const SHORT_HAIR = new Set<Avatar["hair"]>(["pendek", "jabrik"]);

/** Fancy cosmetics unlock as you level up, so there is always a next thing to earn. */
const HAT_LOCK: Partial<Record<Avatar["hat"], number>> = { wizard: 3, crown: 5 };
const TEMPLATE_LOCK: Partial<Record<TemplateId, number>> = { hacker: 3, penyihir: 4, ratu: 5 };

/** Exclusive templates that need a login to use (separate from the level unlocks). */
const LOGIN_TEMPLATES = new Set<TemplateId>(["ninja", "pantai"]);

/** Character creator. Every change saves right away (with the rest of your progress, in this browser). */
export function AvatarEditor({ configured }: { configured: boolean }) {
  const m = useMessages();
  const t = m.avatar;
  const { data: session, isPending } = useSession();
  // Login-gated outfits lock for any signed-out visitor (the login page is always
  // offered); when a backend is configured we wait out the session check first.
  const needLogin = !session && !(configured && isPending);
  const avatar = useProgress((s) => s.avatar);
  const setAvatar = useProgress((s) => s.setAvatar);
  const level = levelFromXp(useProgress((s) => s.xp));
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
        <div role="group" aria-label={t.tryMoves} className="flex flex-wrap gap-2">
          {MOVES.map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={move === a}
              onClick={() => {
                setMove(a);
                setTake((t) => t + 1);
              }}
              className={cn(
                "pixel-btn h-9 cursor-pointer px-3 font-pixel text-body-lg",
                move === a ? "bg-ink text-on-dark" : "bg-surface text-ink hover:bg-surface-muted",
              )}
            >
              {t.moves[a as keyof typeof t.moves]}
            </button>
          ))}
        </div>
        <label className="flex flex-col gap-1.5">
          <span className="font-pixel text-body-lg">{t.name}</span>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={m.home.defaultName} maxLength={40} autoComplete="nickname" />
        </label>
        <div className="flex flex-wrap gap-3">
          <Button variant="accent" onClick={() => setAvatar(randomAvatar())}>
            <Shuffle weight="bold" aria-hidden="true" /> {t.random}
          </Button>
          <Button variant="secondary" onClick={() => setAvatar(DEFAULT_AVATAR)}>
            <ArrowCounterClockwise weight="bold" aria-hidden="true" /> {t.reset}
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {needLogin && (
          <div className="pixel flex flex-col items-start gap-3 bg-sky-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="pixel grid size-10 shrink-0 place-items-center bg-sky-500 text-on-dark">
                <LockSimple weight="fill" size={20} aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="font-pixel text-body-lg">{t.loginNoticeTitle}</p>
                <p className="max-w-[56ch] text-small text-secondary">{t.loginNoticeBody}</p>
              </div>
            </div>
            <Link href="/masuk" className={buttonClasses("primary")}>
              <SignIn weight="bold" aria-hidden="true" /> {t.loginNoticeCta}
            </Link>
          </div>
        )}
        <Part id="template" title={t.templatesTitle}>
          <p className="-mt-1 text-small text-secondary">{t.templatesIntro}</p>
          <div role="group" aria-label={t.templatesTitle} className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-3">
            {(Object.keys(TEMPLATES) as TemplateId[]).map((id) => {
              const on = JSON.stringify(avatar) === JSON.stringify(TEMPLATES[id]);
              const lock = TEMPLATE_LOCK[id];
              const loginLocked = LOGIN_TEMPLATES.has(id) && needLogin;
              const levelLocked = !!lock && level < lock;
              const locked = levelLocked || loginLocked;
              const lockLabel = loginLocked ? t.lockedLogin : levelLocked ? t.lockedLevel(lock!) : "";
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  disabled={locked}
                  aria-label={locked ? `${t.templates[id]} — ${lockLabel}` : t.templates[id]}
                  onClick={() => !locked && setAvatar({ ...TEMPLATES[id] })}
                  className={cn(
                    "pixel-btn relative flex flex-col items-center gap-1 px-2 pt-3 pb-2 font-pixel text-small transition-colors",
                    locked ? "cursor-not-allowed bg-surface-muted text-secondary" : "cursor-pointer",
                    on ? "bg-sun-400 text-ink" : !locked && "bg-surface text-ink hover:bg-surface-muted",
                  )}
                >
                  <Sprite avatar={TEMPLATES[id]} className={cn("h-14 w-auto", locked && "opacity-40 grayscale")} />
                  {locked ? <LockBadge label={lockLabel} level={loginLocked ? undefined : lock} /> : t.templates[id]}
                </button>
              );
            })}
          </div>
        </Part>
        <Part id="tipe" title={t.parts.gender}>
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
        <Part id="kulit" title={t.parts.skin}>
          <Swatches label={t.parts.skin} quiet value={avatar.skin} options={Object.entries(SKINS).map(([k, v]) => [k, v[0], t.options.skin[k as keyof typeof SKINS]])} onPick={(v) => set("skin", v as Avatar["skin"])} />
        </Part>
        <Part id="rambut" title={t.parts.hair}>
          <Choices avatar={{ ...avatar, hat: "none" }} part="hair" onPick={(v) => set("hair", v)} />
          <Swatches
            label={t.hairColor}
            value={avatar.hairColor}
            options={Object.entries(HAIR_COLORS).map(([k, v]) => [k, v, t.options.hairColor[k as keyof typeof HAIR_COLORS]])}
            onPick={(v) => set("hairColor", v as Avatar["hairColor"])}
          />
        </Part>
        <Part id="topi" title={t.parts.hat}>
          <Choices avatar={avatar} part="hat" onPick={(v) => set("hat", v)} locks={HAT_LOCK} level={level} />

          {avatar.hat !== "none" && avatar.hat !== "crown" && <ColorRow label={t.hatColor} value={avatar.hatColor} onPick={(v) => set("hatColor", v)} />}
        </Part>
        <Part id="baju" title={t.parts.shirt}>
          <Choices avatar={avatar} part="shirt" onPick={(v) => set("shirt", v)} />
          <ColorRow label={t.shirtColor} value={avatar.shirtColor} onPick={(v) => set("shirtColor", v)} />
        </Part>
        <Part id="celana" title={t.parts.pants}>
          <Choices avatar={avatar} part="pants" onPick={(v) => set("pants", v)} />
          <ColorRow label={t.pantsColor} value={avatar.pantsColor} onPick={(v) => set("pantsColor", v)} />
        </Part>
        <Part id="sepatu" title={t.parts.shoes}>
          <Choices avatar={avatar} part="shoes" onPick={(v) => set("shoes", v)} />
          <ColorRow label={t.shoesColor} value={avatar.shoesColor} onPick={(v) => set("shoesColor", v)} />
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

/** Style picker: each choice previews your own character wearing it. Some may be level-locked. */
function Choices<P extends ChoicePart>({
  avatar,
  part,
  onPick,
  locks,
  level = 99,
}: {
  avatar: Avatar;
  part: P;
  onPick: (v: Avatar[P]) => void;
  locks?: Partial<Record<Avatar[P], number>>;
  level?: number;
}) {
  const t = useMessages().avatar;
  const labels = t.options[part] as Record<Avatar[P], string>;
  return (
    <div role="group" aria-label={t.pick[part]} className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-3">
      {(Object.keys(labels) as Avatar[P][]).map((v) => {
        const on = avatar[part] === v;
        const lock = locks?.[v];
        const locked = !!lock && level < lock;
        return (
          <button
            key={v}
            type="button"
            aria-pressed={on}
            disabled={locked}
            aria-label={locked ? `${labels[v]} — ${t.lockedLevel(lock!)}` : labels[v]}
            onClick={() => !locked && onPick(v)}
            className={cn(
              "pixel-btn relative flex flex-col items-center gap-1 px-2 pt-3 pb-2 font-pixel text-body transition-colors",
              locked ? "cursor-not-allowed bg-surface-muted text-secondary" : "cursor-pointer",
              on ? "bg-sun-400 text-ink" : !locked && "bg-surface text-ink hover:bg-surface-muted",
            )}
          >
            <Sprite avatar={{ ...avatar, [part]: v }} className={cn("h-14 w-auto", locked && "opacity-40 grayscale")} />
            {locked ? <LockBadge level={lock!} label={t.lockedLevel(lock!)} /> : labels[v]}
          </button>
        );
      })}
    </div>
  );
}

function LockBadge({ level, label }: { level?: number; label: string }) {
  return (
    <span className="flex items-center gap-1 text-tiny text-secondary" title={label}>
      <LockSimple weight="fill" size={11} aria-hidden="true" /> {level ? `Lv ${level}` : label}
    </span>
  );
}

function ColorRow<V extends keyof typeof COLORS>({ label, value, onPick }: { label: string; value: V; onPick: (v: V) => void }) {
  const names = useMessages().avatar.colors;
  return <Swatches label={label} value={value} options={Object.entries(COLORS).map(([k, v]) => [k, v[0], names[k as V]])} onPick={(v) => onPick(v as V)} />;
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
