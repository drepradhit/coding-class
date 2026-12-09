"use client";

import { ArrowRight, EnvelopeSimple, Eye, EyeSlash, GithubLogo, GoogleLogo, LockSimple, UserCircle } from "@phosphor-icons/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Button } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { signIn, signUp } from "@/lib/auth/client";
import { cn } from "@/lib/utils";

/** The login/register card. A Buddy peeks over the top and covers its eyes while you
 * type the password. `enabled` = which social buttons to show. */
export function AuthCard({ enabled }: { enabled: { google: boolean; github: boolean } }) {
  const t = useMessages().auth;
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/dashboard";

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [peeking, setPeeking] = useState(false); // typing the password, hidden
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = mode === "register";
  // Eyes covered while typing a hidden password. Otherwise Buddy reacts to the mode.
  const covering = peeking && !show;
  const mood: BuddyAction = error ? "sad" : busy ? "carry" : register ? "happy" : "wave";
  const bubble = covering ? t.peekBubble : error ? t.errorGeneric : register ? t.greetingRegister : t.greeting;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = register
      ? await signUp.email({ name, email, password, callbackURL: next })
      : await signIn.email({ email, password, callbackURL: next });
    setBusy(false);
    if (res.error) {
      setError(res.error.message || t.errorGeneric);
      return;
    }
    router.push(next);
    router.refresh();
  }

  function switchMode(v: "login" | "register") {
    setMode(v);
    setError(null);
  }

  return (
    <div className="relative w-full max-w-[440px]">
      {/* Buddy peeks over the top edge of the card, with a speech bubble. */}
      <div className="pointer-events-none absolute -top-[86px] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center">
        <span className="pixel mb-1.5 w-max max-w-[18rem] bg-ink px-2.5 py-1 text-center font-pixel text-tiny leading-tight text-on-dark">
          {bubble}
        </span>
        <span className="relative block h-20">
          <Buddy action={covering ? "idle" : mood} className="h-full" />
          {covering && <CoverEyes />}
        </span>
      </div>

      <div className="pixel overflow-hidden bg-surface pt-6">
        {/* Tabs — a clear segmented control. */}
        <div role="tablist" aria-label={t.login} className="grid grid-cols-2 gap-2 px-5 pt-2 sm:px-6">
          {(["login", "register"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              type="button"
              aria-selected={mode === v}
              onClick={() => switchMode(v)}
              className={cn(
                "pixel-btn h-10 cursor-pointer font-pixel text-body-lg transition-transform",
                mode === v ? "bg-sun-400 text-ink" : "bg-surface-muted text-secondary hover:-translate-y-0.5 hover:text-primary",
              )}
            >
              {v === "login" ? t.login : t.register}
            </button>
          ))}
        </div>

        <div className="px-5 pt-5 pb-6 sm:px-6">
          <h1 className="mb-1 text-title">{register ? t.registerTitle : t.loginTitle}</h1>
          <p className="mb-5 text-small text-secondary">{register ? t.registerLead : t.loginLead}</p>

          <form className="flex flex-col gap-3.5" onSubmit={submit}>
            {register && (
              <Field label={t.name} icon={<UserCircle size={18} aria-hidden="true" />}>
                <input
                  className={inputCls}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  autoComplete="name"
                  required
                  maxLength={40}
                />
              </Field>
            )}
            <Field label={t.email} icon={<EnvelopeSimple size={18} aria-hidden="true" />}>
              <input
                className={inputCls}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                autoComplete="email"
                required
              />
            </Field>
            <Field label={t.password} icon={<LockSimple size={18} aria-hidden="true" />}>
              <input
                className={cn(inputCls, "pr-11")}
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPeeking(true)}
                onBlur={() => setPeeking(false)}
                placeholder={t.passwordPlaceholder}
                autoComplete={register ? "new-password" : "current-password"}
                minLength={8}
                required
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? t.hidePassword : t.showPassword}
                className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center text-secondary hover:text-primary"
              >
                {show ? <EyeSlash size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </Field>

            {error && (
              <p role="alert" className="pixel bg-error-bg px-3 py-2 text-small text-ink">
                {error}
              </p>
            )}

            <Button type="submit" disabled={busy} className="mt-1 h-12 w-full">
              {busy ? t.loading : register ? t.submitRegister : t.submitLogin}
              {!busy && <ArrowRight weight="bold" size={16} aria-hidden="true" />}
            </Button>
          </form>

          {(enabled.google || enabled.github) && (
            <>
              <div className="my-4 flex items-center gap-3 font-pixel text-small text-muted">
                <span className="h-[3px] flex-1 bg-border" />
                {t.or}
                <span className="h-[3px] flex-1 bg-border" />
              </div>
              <div className="flex flex-col gap-2">
                {enabled.google && (
                  <Button variant="secondary" className="w-full" disabled={busy} onClick={() => signIn.social({ provider: "google", callbackURL: next })}>
                    <GoogleLogo weight="bold" size={16} aria-hidden="true" />
                    {t.continueGoogle}
                  </Button>
                )}
                {enabled.github && (
                  <Button variant="secondary" className="w-full" disabled={busy} onClick={() => signIn.social({ provider: "github", callbackURL: next })}>
                    <GithubLogo weight="fill" size={16} aria-hidden="true" />
                    {t.continueGithub}
                  </Button>
                )}
              </div>
            </>
          )}

          <button type="button" onClick={() => switchMode(register ? "login" : "register")} className="mt-4 w-full cursor-pointer text-center text-small text-secondary hover:text-primary">
            {register ? t.switchToLogin : t.switchToRegister}
          </button>
        </div>

        {/* A little ground strip at the bottom, so the card reads like a game panel. */}
        <div aria-hidden="true" className="flex items-center justify-center gap-1 border-t-[3px] border-ink bg-dirt py-1.5 shadow-[inset_0_6px_0_var(--teal-400)]">
          <PixelIcon name="coin" size={12} />
          <PixelIcon name="heart" size={12} />
          <PixelIcon name="star" size={12} />
        </div>
      </div>
    </div>
  );
}

const inputCls = "h-11 w-full bg-transparent pr-3 pl-10 text-body text-primary outline-none placeholder:text-muted";

/** Two little hands over Buddy's eyes — the "🙈" while a password is hidden. */
function CoverEyes() {
  return (
    <span aria-hidden="true" className="absolute top-[34%] left-1/2 flex -translate-x-1/2 gap-[2px]">
      {[0, 1].map((i) => (
        <span
          key={i}
          className="size-[16px] rounded-[4px] border-[2.5px] border-ink bg-[#e0a878] shadow-[inset_0_-3px_0_#c98a5a]"
          style={{ transform: `rotate(${i ? 10 : -10}deg)` }}
        />
      ))}
    </span>
  );
}

/** A labelled input shell with a leading icon; children are the control(s). */
function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-pixel text-small text-ink">{label}</span>
      <span className="pixel relative flex items-center bg-surface focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-sky-500">
        <span className="pointer-events-none absolute left-3 text-secondary">{icon}</span>
        {children}
      </span>
    </label>
  );
}
