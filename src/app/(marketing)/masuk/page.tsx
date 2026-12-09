import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { enabledProviders } from "@/lib/auth/auth";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: m.auth.loginTitle };
}

export default async function MasukPage() {
  const enabled = enabledProviders();
  return (
    <main className="pixel relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-sky-100 via-sky-50 to-page px-5 py-12">
      {/* Overworld scenery, matching the map/hero: drifting clouds, bobbing stars + coins, hills. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <PixelIcon name="cloud" size={84} className="animate-drift absolute top-[8%] left-[8%] opacity-90" />
        <PixelIcon name="cloud" size={56} className="animate-drift absolute top-[22%] right-[10%] opacity-80 [animation-delay:2.5s]" />
        <PixelIcon name="cloud" size={64} className="animate-drift absolute top-[44%] left-[4%] opacity-70 [animation-delay:4s]" />
        <PixelIcon name="star" size={18} className="animate-bob absolute top-[14%] right-[28%] opacity-80" />
        <PixelIcon name="star" size={14} className="animate-bob absolute top-[34%] left-[32%] opacity-70 [animation-delay:0.8s]" />
        <PixelIcon name="coin" size={20} className="animate-bob absolute top-[62%] right-[16%] opacity-90 [animation-delay:1.2s]" />
        <PixelIcon name="coin" size={16} className="animate-bob absolute top-[70%] left-[14%] opacity-80 [animation-delay:0.4s]" />
        {/* Rolling hills above the ground band. */}
        <div className="absolute inset-x-0 bottom-9 flex items-end justify-around">
          <span className="size-40 translate-y-24 rounded-t-full bg-teal-400/40" />
          <span className="size-56 translate-y-28 rounded-t-full bg-teal-400/30" />
          <span className="size-36 translate-y-20 rounded-t-full bg-teal-400/40" />
        </div>
      </div>

      {/* Wordmark in the corner, out of the way of the peeking Buddy. */}
      <Link href="/" className="absolute top-5 left-5 z-20 font-pixel text-body-lg text-ink transition-transform hover:-translate-y-0.5 hover:text-teal-700 sm:top-7 sm:left-8">
        {"< Coding Class"}
      </Link>

      <div className="mt-20">
        <Suspense>
          <AuthCard enabled={enabled} />
        </Suspense>
      </div>

      {/* Ground strip with grass tufts. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-9 border-t-[3px] border-ink bg-dirt shadow-[inset_0_8px_0_var(--teal-500),inset_0_12px_0_var(--teal-400)]">
        <div className="absolute -top-1 right-0 left-0 flex justify-around px-6">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="h-2.5 w-1 rounded-t-sm bg-teal-600" style={{ transform: `rotate(${i % 2 ? 8 : -8}deg)` }} />
          ))}
        </div>
      </div>
    </main>
  );
}
