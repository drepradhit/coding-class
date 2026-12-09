import type { Metadata } from "next";
import { AvatarEditor } from "@/components/avatar/AvatarEditor";
import { authConfigured } from "@/lib/auth/auth";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).avatar.title };
}

export default async function KarakterPage() {
  const t = (await getMessages()).avatar;
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-h1">{t.title}</h1>
        <p className="text-secondary">{t.intro}</p>
      </header>
      <AvatarEditor configured={authConfigured()} />
    </div>
  );
}
