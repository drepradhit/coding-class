import { render, waitFor, act } from "@testing-library/react";
import { test, vi, expect, afterEach } from "vitest";
import { ProgressSync } from "@/components/progress/ProgressSync";
import { LessonVisit } from "@/components/progress/LessonProgress";
import { useProgress, emptyProgress } from "@/lib/progress/store";

vi.mock("@/lib/auth/client", () => ({
  useSession: () => ({ data: { user: { id: "learner" } }, isPending: false }),
}));
afterEach(() => {
  vi.unstubAllGlobals();
  useProgress.setState(emptyProgress());
});

test("a signed-in reload restores the server copy before recording a visit, then syncs earned XP once", async () => {
  const prior = "html/pengenalan/apa-itu-html";
  const lesson = "cyber/foundation/p1-l01",
    exercise = "cyber-p1-l01-01";
  let stored = {
    ...emptyProgress(),
    displayName: "Nia",
    xp: 120,
    completedLessons: { [prior]: "2026-01-01" },
  };
  const writes: number[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit) => {
      expect(url).toBe("/api/progress");
      if (init.method === "PUT") {
        stored = JSON.parse(String(init.body));
        writes.push(stored.xp);
      }
      return Response.json(stored);
    }),
  );
  const view = render(
    <>
      <LessonVisit id={lesson} />
      <ProgressSync configured />
    </>,
  );
  await waitFor(() =>
    expect(useProgress.getState().lastVisited?.lessonId).toBe(lesson),
  );
  expect(useProgress.getState().xp).toBe(120);
  act(() => {
    useProgress.getState().recordExercise(exercise, true, 30);
    useProgress.getState().completeLesson(lesson, [lesson]);
  });
  await waitFor(() => expect(stored.xp).toBe(160), { timeout: 3000 });
  expect(stored.completedLessons[prior]).toBe("2026-01-01");
  expect(stored.lastVisited?.lessonId).toBe(lesson);
  view.unmount();
  useProgress.setState(emptyProgress());
  const reload = render(<ProgressSync configured />);
  await waitFor(() => expect(useProgress.getState().xp).toBe(160));
  expect(useProgress.getState().displayName).toBe("Nia");
  expect(useProgress.getState().recordExercise(exercise, true, 30)).toBe(0);
  expect(useProgress.getState().completeLesson(lesson, [lesson])).toBe(0);
  expect(writes).toEqual([120, 160, 160]);
  reload.unmount();
});
