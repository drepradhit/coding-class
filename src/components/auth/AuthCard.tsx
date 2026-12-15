"use client";

import {
  ArrowRight,
  CheckCircle,
  EnvelopeSimple,
  Eye,
  EyeSlash,
  LockSimple,
} from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Logo } from "@/components/shell/Logo";
import { TechIcon } from "@/components/shell/TechIcon";
import { validEmail } from "@/lib/auth/email";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Button } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { signIn, signUp } from "@/lib/auth/client";
import { cn } from "@/lib/utils";

/** Full-screen split sign-in: a game scene on the left (Buddy covers its eyes while you
 * type the password) and the form on the right. `enabled` = which social buttons to show. */
export function AuthCard({
  enabled,
}: {
  enabled: { google: boolean; github: boolean };
}) {
  const t = useMessages().auth;
  const router = useRouter();
  const params = useSearchParams();
  const dest = params.get("next") || "";
  const next = /^\/(?![\/\\])/.test(dest) ? dest : "/dashboard";
  const en = useLocale() === "en";

  const [mode, setMode] = useState<"login" | "register">("login");
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState(false);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (!wait) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [peeking, setPeeking] = useState(false); // typing the password, hidden
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = mode === "register";
  // Eyes covered while typing a hidden password. Otherwise Buddy reacts to the mode.
  const covering = peeking && !show;
  const mood: BuddyAction = error
    ? "sad"
    : busy
      ? "carry"
      : register
        ? "happy"
        : "wave";
  const bubble = covering
    ? t.peekBubble
    : error
      ? t.errorGeneric
      : register
        ? t.greetingRegister
        : t.greeting;

  const invalid = en
    ? "Enter a valid email with a working mail domain."
    : "Email tidak valid. Cek ejaan alamat dan domain email kamu.";
  const offline = en
    ? "Could not send a code. Please try again later."
    : "Kode belum bisa dikirim. Coba lagi nanti.";
  async function requestCode() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/signup-code", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), locale: en ? "en" : "id" }),
      });
      const { code } = await response.json();
      if (code === "WAIT" || code === "SENT") {
        setOtp("");
        setSent(true);
        setWait(60);
        if (code === "WAIT")
          setError(
            en
              ? "Use your latest code or wait a minute."
              : "Pakai kode terakhir atau tunggu satu menit.",
          );
      } else
        setError(
          code === "INVALID_EMAIL"
            ? invalid
            : code === "LIMIT"
              ? en
                ? "Too many requests. Try later."
                : "Terlalu banyak permintaan. Coba lagi nanti."
              : offline,
        );
    } catch {
      setError(offline);
    } finally {
      setBusy(false);
    }
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const address = email.trim().toLowerCase();
    if (register && !validEmail(address)) return setError(invalid);
    if (register && !sent) return requestCode();
    setBusy(true);
    setError(null);
    try {
      const res = register
        ? await signUp.email(
            { name: "Player", email: address, password, callbackURL: next },
            { body: { otp } },
          )
        : await signIn.email({ email: address, password, callbackURL: next });
      if (res.error) {
        setError(
          res.error.code === "INVALID_OTP"
            ? en
              ? "Incorrect, expired or locked code. Check the latest email or resend."
              : "Kode salah, kedaluwarsa, atau terkunci. Cek email terakhir atau kirim ulang."
            : res.error.message || t.errorGeneric,
        );
        return;
      }
      router.push(next);
      router.refresh();
    } catch {
      setError(t.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  function editEmail() {
    setSent(false);
    setOtp("");
    setWait(0);
    setError(null);
  }
  function switchMode(v: "login" | "register") {
    if (busy) return;
    setMode(v);
    editEmail();
  }

  const perks = [t.perkFree, t.perkTry, t.perkProgress];

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* ── LEFT: game scene ─────────────────────────────────────────── */}
      <aside className="relative hidden overflow-hidden border-r-[3px] border-ink bg-gradient-to-b from-sky-200 via-sky-100 to-teal-200 lg:flex lg:flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <PixelIcon
            name="cloud"
            size={96}
            className="absolute top-[10%] left-[8%] animate-drift opacity-95"
          />
          <PixelIcon
            name="cloud"
            size={64}
            className="absolute top-[26%] right-[12%] animate-drift opacity-85 [animation-delay:3s]"
          />
          <PixelIcon
            name="cloud"
            size={72}
            className="absolute top-[6%] right-[32%] animate-drift opacity-70 [animation-delay:5s]"
          />
        </div>

        <Link
          href="/"
          className="relative z-10 m-10 w-max font-pixel text-body-lg text-ink transition-transform hover:-translate-y-0.5 hover:text-teal-700"
        >
          <Logo />
        </Link>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-12 pb-28 text-center">
          {/* Buddy standing on a little platform, with a speech bubble. */}
          <div className="relative mb-8 flex flex-col items-center">
            <span className="mb-2 w-max max-w-[20rem] bg-ink px-3 py-1.5 text-center font-pixel text-small leading-tight text-on-dark pixel">
              {bubble}
            </span>
            <span className="relative block h-28">
              <Buddy action={covering ? "idle" : mood} className="h-full" />
              {covering && <CoverEyes size={26} />}
            </span>
            <span className="-mt-1 h-3 w-24 bg-dirt shadow-[inset_0_3px_0_var(--teal-500)] pixel" />
          </div>

          <h2 className="mb-3 max-w-[18ch] text-display text-ink">
            {t.sceneTitle}
          </h2>
          <p className="mb-7 max-w-[34ch] text-body text-secondary">
            {t.sceneLead}
          </p>

          <ul className="flex flex-col gap-2.5 text-left">
            {perks.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2.5 font-pixel text-small text-ink"
              >
                <CheckCircle
                  size={22}
                  weight="fill"
                  className="shrink-0 text-teal-600"
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Ground band. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-500),inset_0_14px_0_var(--teal-400)]"
        />
      </aside>

      {/* ── RIGHT: form ──────────────────────────────────────────────── */}
      <div className="relative flex items-center justify-center overflow-hidden bg-sky-100 px-6 pt-20 pb-12 sm:px-10 lg:py-14">
        {/* Faint pixel dot-grid so the panel isn't a flat wash. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "radial-gradient(var(--sky-300) 2px, transparent 2px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <PixelIcon
            name="cloud"
            size={72}
            className="absolute top-[12%] right-[10%] animate-drift opacity-60"
          />
          <PixelIcon
            name="cloud"
            size={52}
            className="absolute bottom-[14%] left-[8%] animate-drift opacity-50 [animation-delay:3.5s]"
          />
        </div>

        <Link
          href="/"
          className="absolute top-6 left-6 z-10 w-max font-pixel text-body-lg text-ink transition-transform hover:-translate-y-0.5 hover:text-teal-700 lg:hidden"
        >
          <Logo />
        </Link>

        <div className="relative w-full max-w-[420px] bg-surface p-7 pixel sm:p-8">
          {/* Compact Buddy for narrow screens, where the left scene is hidden. */}
          <div className="mb-6 flex flex-col items-center lg:hidden">
            <span className="mb-1.5 w-max max-w-[18rem] bg-ink px-2.5 py-1 text-center font-pixel text-tiny leading-tight text-on-dark pixel">
              {bubble}
            </span>
            <span className="relative block h-20">
              <Buddy action={covering ? "idle" : mood} className="h-full" />
              {covering && <CoverEyes size={18} />}
            </span>
          </div>

          {/* Tabs — a clear segmented control. */}
          <div
            role="tablist"
            aria-label={t.login}
            className="grid grid-cols-2 gap-2"
          >
            {(["login", "register"] as const).map((v) => (
              <button
                key={v}
                role="tab"
                type="button"
                aria-selected={mode === v}
                onClick={() => switchMode(v)}
                className={cn(
                  "h-11 pixel-btn cursor-pointer font-pixel text-body-lg transition-transform",
                  mode === v
                    ? "bg-sun-400 text-ink"
                    : "bg-surface-muted text-secondary hover:-translate-y-0.5 hover:text-primary",
                )}
              >
                {v === "login" ? t.login : t.register}
              </button>
            ))}
          </div>

          <h1 className="mt-7 mb-1 text-title">
            {sent
              ? en
                ? "Check your email"
                : "Cek email kamu"
              : register
                ? t.registerTitle
                : t.loginTitle}
          </h1>
          <p className="mb-6 text-small break-words text-secondary">
            {sent
              ? en
                ? `Enter the six digits sent to ${email}. Expires in 10 minutes.`
                : `Masukkan 6 digit yang dikirim ke ${email}. Berlaku 10 menit.`
              : register
                ? en
                  ? "Verify your email before creating an account."
                  : "Verifikasi email dulu untuk membuat akun."
                : t.loginLead}
          </p>

          <form className="flex flex-col gap-3.5" onSubmit={submit}>
            {sent ? (
              <>
                <Field
                  label={en ? "Verification code" : "Kode OTP"}
                  icon={<LockSimple size={18} />}
                >
                  <input
                    className={cn(
                      inputCls,
                      "text-center font-mono tracking-[.35em]",
                    )}
                    autoComplete="one-time-code"
                    inputMode="numeric"
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="000000"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/[^0-9]/g, ""))
                    }
                  />
                </Field>
                <p className="text-small text-secondary">
                  {en
                    ? "No code? Check spam or correct your email address."
                    : "Kode belum masuk? Cek spam atau perbaiki alamat email."}
                </p>
                <div className="flex justify-between gap-2 text-small">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={editEmail}
                    className="cursor-pointer underline"
                  >
                    {en ? "Edit email" : "Ubah email"}
                  </button>
                  <button
                    type="button"
                    disabled={busy || wait > 0}
                    onClick={requestCode}
                    className="cursor-pointer underline disabled:opacity-60"
                  >
                    {en ? "Resend" : "Kirim ulang"}
                    {wait > 0 && ` (${wait}s)`}
                  </button>
                </div>
              </>
            ) : (
              <>
                <Field
                  label={t.email}
                  icon={<EnvelopeSimple size={18} aria-hidden="true" />}
                >
                  <input
                    className={inputCls}
                    type="email"
                    disabled={busy}
                    maxLength={254}
                    onInvalid={() => setError(invalid)}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError(null);
                    }}
                    placeholder={t.emailPlaceholder}
                    autoComplete="email"
                    required
                  />
                </Field>
                <Field
                  label={t.password}
                  icon={<LockSimple size={18} aria-hidden="true" />}
                >
                  <input
                    className={cn(inputCls, "pr-11")}
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setPeeking(true)}
                    onBlur={() => setPeeking(false)}
                    placeholder={t.passwordPlaceholder}
                    autoComplete={
                      register ? "new-password" : "current-password"
                    }
                    disabled={busy}
                    minLength={8}
                    maxLength={128}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    aria-label={show ? t.hidePassword : t.showPassword}
                    className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center text-secondary hover:text-primary"
                  >
                    {show ? (
                      <EyeSlash size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </Field>
              </>
            )}
            {error && (
              <p
                role="alert"
                className="bg-error-bg px-3 py-2 text-small text-ink pixel"
              >
                {error}
              </p>
            )}

            <Button type="submit" disabled={busy} className="mt-1 h-12 w-full">
              {busy
                ? t.loading
                : sent
                  ? en
                    ? "Verify & register"
                    : "Verifikasi & daftar"
                  : register
                    ? en
                      ? "Send code"
                      : "Kirim kode OTP"
                    : t.submitLogin}
              {!busy && (
                <ArrowRight weight="bold" size={16} aria-hidden="true" />
              )}
            </Button>
          </form>

          {!sent && (enabled.google || enabled.github) && (
            <>
              <div className="my-5 flex items-center gap-3 font-pixel text-small text-muted">
                <span className="h-[3px] flex-1 bg-border" />
                {t.or}
                <span className="h-[3px] flex-1 bg-border" />
              </div>
              <div className="flex flex-col gap-2">
                {enabled.google && (
                  <Button
                    variant="secondary"
                    className="w-full"
                    disabled={busy}
                    onClick={() =>
                      signIn.social({ provider: "google", callbackURL: next })
                    }
                  >
                    <TechIcon track="google" size={32} />
                    {t.continueGoogle}
                  </Button>
                )}
                {enabled.github && (
                  <Button
                    variant="secondary"
                    className="w-full"
                    disabled={busy}
                    onClick={() =>
                      signIn.social({ provider: "github", callbackURL: next })
                    }
                  >
                    <TechIcon track="github" size={32} />
                    {t.continueGithub}
                  </Button>
                )}
              </div>
            </>
          )}

          <button
            type="button"
            onClick={() => switchMode(register ? "login" : "register")}
            className="mt-5 w-full cursor-pointer text-center text-small text-secondary hover:text-primary"
          >
            {register ? t.switchToLogin : t.switchToRegister}
          </button>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "h-11 w-full bg-transparent pr-3 pl-10 text-body text-primary outline-none placeholder:text-muted";

/** Two little hands over Buddy's eyes — the "🙈" while a password is hidden. */
function CoverEyes({ size = 18 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-[32%] left-1/2 flex -translate-x-1/2 gap-[2px]"
    >
      {[0, 1].map((i) => (
        <span
          key={i}
          className="rounded-[5px] border-[3px] border-ink bg-[#e0a878] shadow-[inset_0_-3px_0_#c98a5a]"
          style={{
            width: size,
            height: size,
            transform: `rotate(${i ? 10 : -10}deg)`,
          }}
        />
      ))}
    </span>
  );
}

/** A labelled input shell with a leading icon; children are the control(s). */
function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-pixel text-small text-ink">{label}</span>
      <span className="relative flex items-center bg-surface pixel focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-sky-500">
        <span className="pointer-events-none absolute left-3 text-secondary">
          {icon}
        </span>
        {children}
      </span>
    </label>
  );
}
