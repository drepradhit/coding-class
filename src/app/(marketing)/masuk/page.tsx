import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { Buddy } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { enabledProviders } from "@/lib/auth/auth";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: m.auth.loginTitle };
}

export default async function MasukPage() {
  const m = await getMessages();
  const enabled = enabledProviders();
  return (
    <main className="pixel relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sky-50 to-page px-5 py-10">
      {/* Overworld scenery, matching the map/hero. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <PixelIcon name="cloud" size={76} className="animate-drift absolute top-10 left-[10%] opacity-90" />
        <PixelIcon name="cloud" size={52} className="animate-drift absolute top-24 right-[12%] opacity-80 [animation-delay:2.5s]" />
        <PixelIcon name="star" size={16} className="animate-bob absolute top-16 right-[30%] opacity-70" />
      </div>

      <Link href="/" className="mb-6 font-pixel text-h3 text-ink hover:text-teal-700">
        Coding Class
      </Link>

      <div className="flex w-full max-w-[560px] flex-col items-center gap-3 sm:flex-row sm:items-end sm:justify-center">
        <div className="hidden shrink-0 flex-col items-center sm:flex">
          <Buddy action="wave" interactive className="h-28" />
          <p className="pixel mt-1 max-w-[12ch] bg-surface px-2 py-1 text-center text-tiny leading-tight">{m.auth.greeting}</p>
        </div>
        <Suspense>
          <AuthCard enabled={enabled} />
        </Suspense>
      </div>

      {/* Ground strip. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-8 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-400)]" />
    </main>
  );
}
