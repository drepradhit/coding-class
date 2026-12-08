"use client";

import { SignOut } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMessages } from "@/components/i18n/I18nProvider";
import { buttonClasses } from "@/components/ui/Button";
import { signOut, useSession } from "@/lib/auth/client";
import { cn } from "@/lib/utils";

/** TopBar auth control. Hidden entirely when auth isn't configured. */
export function AccountMenu({ configured }: { configured: boolean }) {
  const t = useMessages().auth;
  const router = useRouter();
  const pathname = usePathname();
  // Hooks run unconditionally; when unconfigured we just ignore the (null) session.
  const { data: session, isPending } = useSession();
  const loginLink = (
    <Link href={`/masuk?next=${encodeURIComponent(pathname)}`} className={cn(buttonClasses("accent", "sm"))}>
      {t.login}
    </Link>
  );

  // Without a configured backend there's no session to check — just offer the page.
  if (!configured) return loginLink;
  if (isPending) return null;
  if (!session) return loginLink;

  return (
    <button
      type="button"
      onClick={() => signOut({ fetchOptions: { onSuccess: () => router.refresh() } })}
      className={cn(buttonClasses("secondary", "sm"))}
      title={t.logout}
    >
      <SignOut weight="bold" size={14} aria-hidden="true" />
      <span className="hidden sm:inline">{t.logout}</span>
    </button>
  );
}
