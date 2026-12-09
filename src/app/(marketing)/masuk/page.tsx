import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { enabledProviders } from "@/lib/auth/auth";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: m.auth.loginTitle };
}

export default async function MasukPage() {
  const enabled = enabledProviders();
  return (
    <main className="pixel min-h-dvh bg-page">
      <Suspense>
        <AuthCard enabled={enabled} />
      </Suspense>
    </main>
  );
}
