import type { ReactNode } from "react";
import { BottomTabBar } from "./BottomTabBar";
import { ShellGrid } from "./ShellGrid";
import { Sidebar } from "./Sidebar";
import { StatusBar } from "./StatusBar";
import { TopBar } from "./TopBar";

export function AppShell({ exerciseIds, children }: { exerciseIds: string[]; children: ReactNode }) {
  return (
    <>
      <a href="#konten" className="fixed top-3 left-3 z-50 -translate-y-20 rounded-control bg-teal-700 px-4 py-2 text-small font-semibold text-on-accent focus:translate-y-0">
        Lewati ke konten
      </a>
      <ShellGrid>
        <Sidebar exerciseIds={exerciseIds} />
        <div className="flex min-w-0 flex-col">
          <TopBar />
          <main id="konten" className="min-w-0 flex-1 px-5 pt-6 pb-28 md:pb-16 lg:px-8 lg:pt-8">
            {children}
          </main>
        </div>
      </ShellGrid>
      <BottomTabBar />
      <StatusBar />
    </>
  );
}
