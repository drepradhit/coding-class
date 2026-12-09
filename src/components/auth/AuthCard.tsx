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

/** The login/register card, with a Buddy NPC that reacts. `enabled` = which socials to show. */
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
  const [busy, setBusy] = useState(false);
  const [focus, setFocus] = useState<"none" | "password">("none");
  const [error, setError] = useState<string | null>(null);

  const register = mode === "register";

  // Buddy mirrors what you're doing, so the page feels alive without being noisy.
  const mood: BuddyAction = error ? "sad" : busy ? "carry" : focus === "password" ? "think" : register ? "happy" : "wave";
  const bubble = error ? t.errorGeneric : register ? t.greetingRegister : t.greeting;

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
    <div className="flex w-full max-w-[520px] flex-col items-center gap-0 sm:flex-row sm:items-end sm:gap-0">
      {/* Buddy NPC, reacting to what you do. */}
      <div className="z-10 -mb-3 flex shrink-0 flex-col items-center sm:mr-[-14px] sm:mb-0 sm:items-end">
        <Buddy action={mood} interactive className="h-24 sm:h-28" />
        <p className="pixel relative max-w-[16ch] bg-ink px-2.5 py-1.5 text-center text-tiny leading-snug text-on-dark">
          {bubble}
        </p>
      </div>

      <div className="pixel w-full min-w-0 bg-surface">
        {/* Header band, like a game menu title. */}
        <h1 className="flex items-center gap-2 border-b-[3px] border-ink bg-sun-400 px-4 py-2.5 font-pixel text-body-lg text-ink">
          <PixelIcon name="star" size={16} />
          {register ? t.registerTitle : t.loginTitle}
        </h1>

        <div className="p-5 sm:p-6">
          {/* Segmented tabs — both are real pixel buttons. */}
          <div role="tablist" aria-label={t.login} className="mb-5 grid grid-cols-2 gap-2">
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

          <form className="flex flex-col gap-3.5" onSubmit={submit}>
            {register && (
              <Field label={t.name} icon={<UserCircle size={18} aria-hidden="true" />}>
                <input
                  className="h-11 w-full bg-transparent pr-3 pl-10 text-body text-primary outline-none placeholder:text-muted"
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
                className="h-11 w-full bg-transparent pr-3 pl-10 text-body text-primary outline-none placeholder:text-muted"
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
                className="h-11 w-full bg-transparent pr-11 pl-10 text-body text-primary outline-none placeholder:text-muted"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocus("password")}
                onBlur={() => setFocus("none")}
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

            <Button type="submit" disabled={busy} className="mt-1 w-full">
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
      </div>
    </div>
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
