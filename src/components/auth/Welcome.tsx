"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { Button } from "@/components/ui/Button";
import { TrackTile } from "@/components/ui/TrackTile";
import { goals } from "@/lib/auth/goals";
import { useProgress } from "@/lib/progress/store";
import { cn } from "@/lib/utils";

export function Welcome() {
  const en = useLocale() === "en";
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [roleStep, choose] = useState(false);
  const [role, setRole] = useState("");
  const [saving, busy] = useState(false);
  const [error, fail] = useState(false);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || saving) return;
    if (!roleStep) {
      choose(true);
      return;
    }
    if (!role) return;
    busy(true);
    fail(false);
    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name.trim(), role }),
      });
      if (!response.ok) throw Error();
      useProgress.setState({
        displayName: name.trim(),
        careerGoal: role,
        onboarding: false,
      });
    } catch {
      fail(true);
      busy(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => e.preventDefault()}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,34rem)] overflow-y-auto bg-surface p-5 text-primary pixel backdrop:bg-ink/75 sm:p-8"
      aria-labelledby="welcome-heading"
    >
      <form onSubmit={submit} className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <Buddy
            action={roleStep ? "happy" : "wave"}
            className="h-16 shrink-0"
          />
          <div className="min-w-0">
            <p className="font-pixel text-small text-secondary">
              BIT · {roleStep ? 2 : 1} / 2
            </p>
            <h2
              id="welcome-heading"
              className="text-h2 break-words"
              aria-live="polite"
            >
              {roleStep
                ? en
                  ? `What role are you aiming for, ${name.trim()}?`
                  : `${name.trim()}, kamu ingin jadi apa?`
                : en
                  ? "What should I call you?"
                  : "Aku panggil kamu siapa?"}
            </h2>
          </div>
        </div>
        {!roleStep ? (
          <label className="grid gap-2 font-pixel text-body-lg">
            {en ? "Display name" : "Nama panggilan"}
            <input
              className="h-12 w-full bg-surface-muted px-4 font-sans text-body pixel"
              autoComplete="nickname"
              required
              maxLength={40}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={en ? "Your name" : "Nama panggilanmu"}
            />
          </label>
        ) : (
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="mb-4 text-small text-secondary">
              {en
                ? "Pick a goal for your dashboard. All courses stay open."
                : "Pilih target untuk dashboard kamu. Semua course tetap terbuka."}
            </legend>
            {goals.map(([id, title, track]) => (
              <label
                key={id}
                className={cn(
                  "relative flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 px-2 py-2 text-center text-small font-bold pixel focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-sky-500 sm:flex-row sm:justify-start sm:gap-3 sm:text-left",
                  role === id
                    ? "bg-sun-400 text-ink"
                    : "bg-surface-muted hover:-translate-y-0.5",
                )}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="role"
                  value={id}
                  checked={role === id}
                  onChange={() => setRole(id)}
                  disabled={saving}
                />
                <TrackTile track={track} size={36} />
                {en && id === "explore" ? "Still exploring" : title}
                {role === id && (
                  <span className="absolute top-1 right-1" aria-hidden>
                    ✓
                  </span>
                )}
              </label>
            ))}
          </fieldset>
        )}
        {error && (
          <p role="alert">
            {en
              ? "Could not save your profile. Please retry."
              : "Profil belum tersimpan. Coba lagi."}
          </p>
        )}
        <div className="flex gap-3">
          {roleStep && (
            <Button
              variant="secondary"
              disabled={saving}
              onClick={() => choose(false)}
            >
              {en ? "Back" : "Kembali"}
            </Button>
          )}
          <Button
            className="flex-1"
            type="submit"
            disabled={saving || !name.trim() || (roleStep && !role)}
          >
            {saving
              ? "…"
              : roleStep
                ? en
                  ? "Start learning"
                  : "Mulai belajar"
                : en
                  ? "Next →"
                  : "Lanjut →"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
