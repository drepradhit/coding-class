import type { ReactNode } from "react";
import { BottomTabBar } from "./BottomTabBar";
import { FloatingBubbles } from "./FloatingBubbles";
import { MobileTopBar } from "./MobileTopBar";
import { Sidebar, type SidebarProfile } from "./Sidebar";

type AppShellProps = {
  profile: SidebarProfile;
  pendingExercises: number;
  children: ReactNode;
};

export function AppShell({
  profile,
  pendingExercises,
  children,
}: AppShellProps) {
  return (
    <>
      <a
        href="#konten"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-pill bg-ink px-4 py-2 text-small font-semibold text-on-dark focus:translate-y-0"
      >
        Lewati ke konten
      </a>
      <div className="md:px-5 md:py-10 xl:px-14">
        {/* No overflow-hidden: floating bubbles and the playground bar must cross the shell edge. */}
        <div className="relative mx-auto min-h-dvh max-w-[1360px] bg-surface md:min-h-0 md:rounded-shell md:shadow-shell">
          <FloatingBubbles />
          <MobileTopBar name={profile.name} />
          <div className="grid gap-8 p-5 pb-32 md:grid-cols-[72px_minmax(0,1fr)] md:pb-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:p-8 xl:grid-cols-[240px_minmax(0,1fr)]">
            <Sidebar profile={profile} pendingExercises={pendingExercises} />
            <main id="konten" className="min-w-0">
              {children}
            </main>
          </div>
        </div>
      </div>
      <BottomTabBar />
    </>
  );
}
