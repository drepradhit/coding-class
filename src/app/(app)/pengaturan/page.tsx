import type { Metadata } from "next";
import { SettingsPanel } from "@/components/progress/SettingsPanel";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).settings.title };
}

export default async function PengaturanPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1">{(await getMessages()).settings.heading}</h1>
      <SettingsPanel />
    </div>
  );
}
