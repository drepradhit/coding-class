import { LockSimple } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Buddy } from "@/components/illustrations/Buddy";
import { buttonClasses } from "@/components/ui/Button";
import { getMessages } from "@/lib/i18n/server";

/** Shown in place of a gated lesson's body for guests. `href` is where to return after login. */
export async function LessonLockWall({ href }: { href: string }) {
  const m = await getMessages();
  const t = m.auth;
  return (
    <div className="pixel my-8 flex flex-col items-center gap-4 bg-sun-50 p-8 text-center">
      <Buddy action="think" className="h-24" />
      <span className="pixel grid size-12 place-items-center bg-ink text-on-dark">
        <LockSimple weight="fill" size={22} aria-hidden="true" />
      </span>
      <h2 className="text-h3">{t.lockTitle}</h2>
      <p className="max-w-[40ch] text-secondary">{t.lockBody}</p>
      <Link href={`/masuk?next=${encodeURIComponent(href)}`} className={buttonClasses("primary", "md")}>
        {t.lockCta}
      </Link>
    </div>
  );
}
