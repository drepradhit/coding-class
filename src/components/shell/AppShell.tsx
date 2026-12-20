import type { ReactNode } from "react";
import { getMessages } from "@/lib/i18n/server";
import { BottomTabBar } from "./BottomTabBar";
import { ShellGrid } from "./ShellGrid";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export async function AppShell({ exerciseIds, children }: { exerciseIds: string[]; children: ReactNode }) {
  const m = await getMessages();
  return (
    <>
      <a href="#konten" className="fixed top-3 left-3 z-50 -translate-y-20 rounded-control bg-navy px-4 py-2 font-pixel text-small font-semibold text-on-dark focus:translate-y-0">
        {m.nav.skip}
      </a>
      <ShellGrid>
        <Sidebar exerciseIds={exerciseIds} />
        <div className="flex min-w-0 flex-col">
          <TopBar />
          <main id="konten" className="min-w-0 flex-1 px-4 pt-4 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-5 sm:pt-6 md:pb-16 lg:px-8 lg:pt-8">
            {children}
          </main>
        </div>
      </ShellGrid>
      <BottomTabBar />
    </>
  );
}
