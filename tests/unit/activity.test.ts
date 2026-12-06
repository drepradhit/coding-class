import { activityByDay } from "@/lib/progress/activity";

test("counts lessons and passed exercises per Jakarta day for the last 7 days", () => {
  const days = activityByDay(
    {
      completedLessons: { a: "2026-12-07T01:00:00Z", b: "2026-12-06T18:00:00Z", old: "2026-11-01T01:00:00Z" },
      exercises: {
        x: { status: "passed", attempts: 1, at: "2026-12-05T03:00:00Z" },
        y: { status: "failed", attempts: 2, at: "2026-12-07T03:00:00Z" },
      },
    },
    "2026-12-07T05:00:00Z",
  );
  expect(days).toHaveLength(7);
  expect(days.at(-1)).toMatchObject({ date: "2026-12-07", count: 2 }); // a + b (18:00Z = 01:00 WIB on the 7th)
  expect(days.at(-3)).toMatchObject({ date: "2026-12-05", count: 1 });
  expect(days[0]!.date).toBe("2026-12-01");
  expect(days.reduce((s, d) => s + d.count, 0)).toBe(3);
});
