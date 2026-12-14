import { defineExercise } from "@/lib/exercise";
import { emptyProgress, sanitizeProgress, useProgress } from "@/lib/progress/store";

beforeEach(() => useProgress.setState(emptyProgress()));

describe("progress store", () => {
  test("corrupt or foreign persisted data falls back to empty progress", () => {
    expect(sanitizeProgress("not json")).toEqual(emptyProgress());
    expect(sanitizeProgress({ xp: "banyak" })).toEqual(emptyProgress());
    expect(sanitizeProgress(null)).toEqual(emptyProgress());
    const ok = { ...emptyProgress(), xp: 30 };
    expect(sanitizeProgress(ok).xp).toBe(30);
    // Saves from before avatars existed, or with a broken one, keep their progress and get the default look.
    expect(sanitizeProgress({ ...ok, avatar: undefined }).avatar).toEqual(emptyProgress().avatar);
    expect(sanitizeProgress({ ...ok, avatar: { hat: "jetpack" } })).toEqual({ ...ok, avatar: emptyProgress().avatar });
  });

  test("completing a lesson gives +10 once, starts the streak and awards hello-world", () => {
    const s = useProgress.getState();
    expect(s.completeLesson("html/a", ["html/a", "html/b"], "2026-12-07T03:00:00Z")).toBe(10);
    expect(useProgress.getState().completeLesson("html/a", ["html/a", "html/b"], "2026-12-07T04:00:00Z")).toBe(0);
    const p = useProgress.getState();
    expect(p.xp).toBe(10);
    expect(p.streak.current).toBe(1);
    expect(p.badges).toContain("hello-world");
    expect(p.badges).not.toContain("lulus-html");
  });

  test("finishing every lesson of a track awards its badge", () => {
    const ids = ["html/a", "html/b"];
    useProgress.getState().completeLesson("html/a", ids, "2026-12-07T03:00:00Z");
    useProgress.getState().completeLesson("html/b", ids, "2026-12-07T03:00:00Z");
    expect(useProgress.getState().badges).toContain("lulus-html");
  });

  test("exercise xp depends on attempts and is never given twice", () => {
    const rec = (passed: boolean) => useProgress.getState().recordExercise("html-x-01", passed, 20, "2026-12-07T03:00:00Z");
    expect(rec(false)).toBe(0);
    expect(rec(true)).toBe(10);
    expect(rec(true)).toBe(0);
    const e = useProgress.getState().exercises["html-x-01"]!;
    expect(e).toMatchObject({ status: "passed", attempts: 3 });
    expect(useProgress.getState().xp).toBe(10);
    expect(useProgress.getState().badges).toContain("latihan-pertama");
  });

  test("seven-day streak gives a one-time +50 bonus", () => {
    useProgress.setState({ streak: { current: 6, best: 6, lastActiveDate: "2026-12-06" } });
    useProgress.getState().completeLesson("html/a", ["html/a", "html/b"], "2026-12-07T03:00:00Z");
    const p = useProgress.getState();
    expect(p.streak.current).toBe(7);
    expect(p.xp).toBe(10 + 50);
    expect(p.badges).toContain("streak-7");
  });
});

describe("defineExercise", () => {
  test("accepts a valid quiz and fills default xp", () => {
    const q = defineExercise({
      id: "html-dasar-01",
      track: "html",
      type: "quiz",
      title: "t",
      prompt: "p",
      hint: "h",
      options: [
        { text: "a", correct: true, explain: "x" },
        { text: "b", correct: false, explain: "x" },
        { text: "c", correct: false, explain: "x" },
        { text: "d", correct: false, explain: "x" },
      ],
    });
    expect(q.xp).toBe(20);
  });

  test("rejects a quiz with two correct options and a fill-blank with mismatched answers", () => {
    const opt = (correct: boolean) => ({ text: "a", correct, explain: "x" });
    expect(() =>
      defineExercise({ id: "html-dasar-02", track: "html", type: "quiz", title: "t", prompt: "p", hint: "h", options: [opt(true), opt(true), opt(false), opt(false)] }),
    ).toThrow();
    expect(() =>
      defineExercise({ id: "html-dasar-03", track: "html", type: "fill-blank", title: "t", prompt: "p", hint: "h", code: "<[[0]]>", answers: [["h1"], ["h1"]] }),
    ).toThrow();
  });
});

test("practice across tracks preserves bookmarks, avatar and roadmap settings", () => {
  const lesson="c/dasar-c/halo-c";
  useProgress.setState({ displayName:"Rani",roadmaps:{web:"frontend"},bookmarks:["cyber/intro"] });
  const before=useProgress.getState();
  before.toggleBookmark(lesson);
  before.recordExercise("c-halo-01",false,20);
  before.recordExercise("c-halo-01",true,20);
  const saved=sanitizeProgress(JSON.parse(JSON.stringify(useProgress.getState())));
  expect(saved.bookmarks).toEqual(["cyber/intro",lesson]);
  expect(saved.avatar).toEqual(before.avatar);
  expect(saved.roadmaps).toEqual(before.roadmaps);
  expect(saved.displayName).toEqual("Rani");
});
