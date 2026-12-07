import type { Metadata } from "next";
import { PlaygroundLoader } from "@/components/playground/PlaygroundLoader";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Playground", description: (await getMessages()).playground.description };
}

export default function PlaygroundPage() {
  return <PlaygroundLoader />;
}
