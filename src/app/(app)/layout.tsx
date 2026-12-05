import { AppShell } from "@/components/shell/AppShell";
import { allExercises } from "@/lib/exercises";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return <AppShell exerciseIds={allExercises().map((e) => e.id)}>{children}</AppShell>;
}
