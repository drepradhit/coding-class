"use client";

import type { ReactNode } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";

type Variant =
  | "buttonsPayment"
  | "personaCard"
  | "survey"
  | "flow"
  | "groupedChips"
  | "wireframe"
  | "hierarchy"
  | "buttonVariants"
  | "form"
  | "bottomNav"
  | "microcopy";

/** A Figma-like preview frame: a title bar, then a dotted design canvas holding a rendered mock (no code). */
function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="pixel my-8 overflow-hidden bg-surface">
      <figcaption className="flex items-center gap-2 border-b-[3px] border-ink bg-sky-50 px-3 py-2">
        <span className="flex gap-1" aria-hidden="true">
          {["bg-coral-500", "bg-sun-400", "bg-teal-500"].map((c) => (
            <span key={c} className={`size-3 border-2 border-ink ${c}`} />
          ))}
        </span>
        <span className="font-pixel text-small text-secondary">{label}</span>
      </figcaption>
      <div className="flex flex-wrap items-start justify-center gap-4 bg-[radial-gradient(var(--surface-sunken)_1px,transparent_1px)] [background-size:12px_12px] p-6">
        {children}
      </div>
    </figure>
  );
}

const card = "pixel bg-surface p-3";

export function DesignMock({ variant }: { variant: Variant }) {
  const m = useMessages().diagram.mock;

  const body = (() => {
    switch (variant) {
      case "buttonsPayment":
        return (
          <div className="flex flex-col items-center gap-3">
            <p className="font-sans text-body">{m.total}</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-surface-muted px-4 py-2 text-small text-secondary/50">{m.payWeak}</span>
              <span className="pixel-btn bg-teal-400 px-5 py-2.5 font-pixel text-body font-bold text-ink">{m.payStrong}</span>
            </div>
          </div>
        );
      case "personaCard":
        return (
          <div className={`${card} max-w-xs text-small`}>
            {([[m.personaUser, m.personaUserVal], [m.personaNeed, m.personaNeedVal], [m.personaWhy, m.personaWhyVal]] as const).map(([k, v]) => (
              <p key={k} className="leading-relaxed">
                <strong>{k}:</strong> {v}
              </p>
            ))}
          </div>
        );
      case "survey":
        return (
          <fieldset className={`${card} max-w-xs`}>
            <legend className="px-1 font-pixel text-small">{m.surveyQ}</legend>
            <div className="mt-2 flex flex-col gap-2 text-small">
              {[m.surveyDaily, m.surveyWeekly, m.surveyRare].map((o) => (
                <span key={o} className="flex items-center gap-2">
                  <span className="size-4 rounded-full border-2 border-ink" aria-hidden="true" /> {o}
                </span>
              ))}
            </div>
          </fieldset>
        );
      case "flow":
        return (
          <div className="flex flex-wrap items-center gap-2">
            {m.flow.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                <span className="pixel bg-sun-50 px-3 py-2 font-pixel text-small text-ink">{step}</span>
                {i < m.flow.length - 1 && <span aria-hidden="true" className="font-pixel text-secondary">→</span>}
              </span>
            ))}
          </div>
        );
      case "groupedChips":
        return (
          <div className="flex flex-col gap-3">
            {([[m.menuGroup, m.menuItems], [m.helpGroup, m.helpItems]] as const).map(([group, items]) => (
              <div key={group} className="flex flex-col gap-1.5">
                <p className="font-pixel text-small font-bold">{group}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((it) => (
                    <span key={it} className="pixel bg-sky-50 px-2.5 py-1 text-small">{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      case "wireframe":
        return (
          <div className="pixel flex w-56 flex-col gap-2 bg-surface-muted p-3">
            <div className="grid place-items-center bg-surface-sunken py-2 font-pixel text-tiny text-secondary">{m.wfLogo}</div>
            <div className="grid h-16 place-items-center bg-surface-sunken font-pixel text-tiny text-secondary">{m.wfImage}</div>
            <div className="grid place-items-center bg-surface-sunken py-2 font-pixel text-tiny text-secondary">{m.wfTitle}</div>
            <div className="grid place-items-center bg-ink/70 py-2 font-pixel text-tiny text-on-dark">{m.wfBtn}</div>
          </div>
        );
      case "hierarchy":
        return (
          <>
            <div className={`${card} w-48`}>
              <p className="font-sans text-small">{m.dishName}</p>
              <p className="font-sans text-small">{m.dishPrice}</p>
              <p className="font-sans text-small">{m.dishDesc}</p>
              <p className="mt-2 font-pixel text-tiny text-coral-700">{m.flat}</p>
            </div>
            <div className={`${card} w-48`}>
              <p className="font-sans text-h3 font-bold leading-tight">{m.dishName}</p>
              <p className="font-sans text-body-lg font-bold text-teal-700">{m.dishPrice}</p>
              <p className="font-sans text-tiny text-secondary">{m.dishDesc}</p>
              <p className="mt-2 font-pixel text-tiny text-teal-700">{m.layered}</p>
            </div>
          </>
        );
      case "buttonVariants":
        return (
          <div className="flex flex-wrap items-center gap-2">
            <span className="pixel-btn bg-sky-500 px-4 py-2 font-pixel text-small text-on-dark">{m.save}</span>
            <span className="pixel border-2 border-sky-700 bg-surface px-4 py-2 font-pixel text-small text-sky-800">{m.cancel}</span>
            <span className="pixel-btn bg-coral-500 px-4 py-2 font-pixel text-small text-on-dark">{m.delete}</span>
          </div>
        );
      case "form":
        return (
          <div className={`${card} flex w-60 flex-col gap-1.5`}>
            <span className="font-pixel text-small font-bold">{m.phoneLabel}</span>
            <span className="pixel border-2 border-ink bg-surface px-3 py-2 text-small text-secondary/60">{m.phonePlaceholder}</span>
            <span className="text-tiny text-coral-700">{m.phoneErr}</span>
            <span className="pixel-btn mt-2 bg-teal-400 py-2.5 text-center font-pixel text-small font-bold text-ink">{m.sendCode}</span>
          </div>
        );
      case "bottomNav":
        return (
          <div className="pixel flex w-64 flex-col overflow-hidden bg-surface">
            <div className="px-3 py-6 text-small text-secondary">{m.pageContent}</div>
            <nav className="flex border-t-[3px] border-ink">
              {([[m.navHome, true], [m.navSearch, false], [m.navOrders, false], [m.navProfile, false]] as const).map(([lbl, active]) => (
                <span
                  key={lbl}
                  className={`flex-1 py-2.5 text-center font-pixel text-tiny ${active ? "border-t-[3px] -mt-[3px] border-sky-500 font-bold text-sky-700" : "text-secondary"}`}
                >
                  {lbl}
                </span>
              ))}
            </nav>
          </div>
        );
      case "microcopy":
        return (
          <>
            <div className={`${card} w-56 text-small`}>
              <p className="font-bold">{m.badTitle}</p>
              <p className="text-secondary">{m.badBody}</p>
              <span className="pixel mt-2 inline-block bg-surface px-3 py-1 font-pixel text-tiny">{m.ok}</span>
              <p className="mt-2 font-pixel text-tiny text-coral-700">{m.bad}</p>
            </div>
            <div className={`${card} w-56 text-small`}>
              <p className="font-bold">{m.goodTitle}</p>
              <p className="text-secondary">{m.goodBody}</p>
              <span className="pixel mt-2 inline-block bg-surface px-3 py-1 font-pixel text-tiny">{m.retry}</span>
              <p className="mt-2 font-pixel text-tiny text-teal-700">{m.good}</p>
            </div>
          </>
        );
    }
  })();

  return <Frame label={m.label}>{body}</Frame>;
}
