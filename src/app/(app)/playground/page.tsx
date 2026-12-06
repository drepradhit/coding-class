import type { Metadata } from "next";
import { PlaygroundLoader } from "@/components/playground/PlaygroundLoader";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Playground", description: (await getMessages()).playground.description };
}

export default async function PlaygroundPage() {
  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h1 className="text-h1">Playground</h1>
        <p className="text-secondary">{(await getMessages()).playground.intro}</p>
      </header>
      <PlaygroundLoader />
    </div>
  );
}
