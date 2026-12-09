"use client";

import { FloppyDisk } from "@phosphor-icons/react";
import Link from "next/link";
import { useMessages } from "@/components/i18n/I18nProvider";
import { buttonClasses } from "@/components/ui/Button";
import { useSession } from "@/lib/auth/client";

/**
 * Reminds guests that nothing is saved until they log in. The login page is
 * always offered (like the nav's "Masuk"), so this shows for any signed-out
 * visitor; it only waits out the session check when a backend is configured.
 */
export function GuestNotice({ configured }: { configured: boolean }) {
  const t = useMessages().home;
  const { data: session, isPending } = useSession();
  if (session || (configured && isPending)) return null;
  return (
    <div className="pixel flex flex-col items-start gap-4 bg-sun-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex items-start gap-3">
        <span className="pixel grid size-10 shrink-0 place-items-center bg-sun-400 text-ink">
          <FloppyDisk weight="fill" size={20} aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-0.5">
          <p className="font-pixel text-body-lg">{t.guestTitle}</p>
          <p className="max-w-[60ch] text-small text-secondary">{t.guestBody}</p>
        </div>
      </div>
      <Link href="/masuk" className={buttonClasses("primary")}>
        {t.guestCta}
      </Link>
    </div>
  );
}
