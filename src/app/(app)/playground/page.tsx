import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/ComingSoon";

export const metadata: Metadata = { title: "Playground" };

export default function Page() {
  return <ComingSoon title="Playground" description="Playground HTML, CSS, dan JavaScript sedang disiapkan." />;
}
