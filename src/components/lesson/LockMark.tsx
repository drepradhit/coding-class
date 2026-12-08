"use client";

import { LockSimple } from "@phosphor-icons/react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { useSession } from "@/lib/auth/client";

/** A small lock on gated lessons, shown only to guests (and only when login is configured). */
export function LockMark({ gated, configured }: { gated: boolean; configured: boolean }) {
  const t = useMessages().auth;
  const { data: session } = useSession();
  if (!configured || !gated || session) return null;
  return <LockSimple weight="fill" size={14} className="shrink-0 text-ink/40" aria-label={t.lockTitle} />;
}
