import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/ComingSoon";
import { getMessages } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).certificate.title };
}

export default async function Page() {
  const t = (await getMessages()).certificate;
  return <ComingSoon title={t.title} description={t.description} />;
}
