"use client";

import { Eye, EyeSlash, GithubLogo, GoogleLogo } from "@phosphor-icons/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { signIn, signUp } from "@/lib/auth/client";
import { cn } from "@/lib/utils";

/** The login/register card. `enabled` says which social buttons to show. */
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
  const [error, setError] = useState<string | null>(null);

  const register = mode === "register";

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

  return (
    <div className="pixel w-[min(92vw,420px)] bg-surface p-5 sm:p-6">
      {/* Tabs */}
      <div role="tablist" aria-label={t.login} className="mb-5 flex gap-2">
        {(["login", "register"] as const).map((v) => (
          <button
            key={v}
            role="tab"
            type="button"
            aria-selected={mode === v}
            onClick={() => {
              setMode(v);
              setError(null);
            }}
            className={cn(
              "h-9 flex-1 cursor-pointer font-pixel text-body-lg",
              mode === v ? "pixel-btn bg-sun-400 text-ink" : "text-secondary hover:text-primary",
            )}
          >
            {v === "login" ? t.login : t.register}
          </button>
        ))}
      </div>

      <h1 className="mb-4 text-title">{register ? t.registerTitle : t.loginTitle}</h1>

      <form className="flex flex-col gap-3" onSubmit={submit}>
        {register && (
          <label className="flex flex-col gap-1.5">
            <span className="text-small font-semibold">{t.name}</span>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePlaceholder} autoComplete="name" required maxLength={40} />
          </label>
        )}
        <label className="flex flex-col gap-1.5">
          <span className="text-small font-semibold">{t.email}</span>
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailPlaceholder} autoComplete="email" required />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-small font-semibold">{t.password}</span>
          <div className="relative">
            <Input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.passwordPlaceholder}
              autoComplete={register ? "new-password" : "current-password"}
              minLength={8}
              required
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? t.hidePassword : t.showPassword}
              className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center text-secondary hover:text-primary"
            >
              {show ? <EyeSlash size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
            </button>
          </div>
        </label>

        {error && (
          <p role="alert" className="pixel bg-error-bg px-3 py-2 text-small text-ink">
            {error}
          </p>
        )}

        <Button type="submit" disabled={busy} className="mt-1 w-full">
          {busy ? t.loading : register ? t.submitRegister : t.submitLogin}
        </Button>
      </form>

      {(enabled.google || enabled.github) && (
        <>
          <div className="my-4 flex items-center gap-3 text-small text-muted">
            <span className="h-[3px] flex-1 bg-border" />
            {t.or}
            <span className="h-[3px] flex-1 bg-border" />
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            {enabled.google && (
              <Button variant="secondary" className="flex-1" disabled={busy} onClick={() => signIn.social({ provider: "google", callbackURL: next })}>
                <GoogleLogo weight="bold" size={16} aria-hidden="true" />
                {t.continueGoogle}
              </Button>
            )}
            {enabled.github && (
              <Button variant="secondary" className="flex-1" disabled={busy} onClick={() => signIn.social({ provider: "github", callbackURL: next })}>
                <GithubLogo weight="fill" size={16} aria-hidden="true" />
                {t.continueGithub}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
