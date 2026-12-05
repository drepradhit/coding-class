import { AppShell } from "@/components/shell/AppShell";
import { mockPendingExercises, mockProfile } from "@/lib/mock";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <AppShell profile={mockProfile} pendingExercises={mockPendingExercises}>
      {children}
    </AppShell>
  );
}
