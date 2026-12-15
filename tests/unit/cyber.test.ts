import { practice } from "../../content/cyber/practice";
import { readFileSync, readdirSync } from "node:fs";
import { cyber, examFor } from "../../content/exercises/cyber";
import { grade } from "@/lib/cyber/grade";
import { scene } from "@/lib/cyber/schema";
import { reference } from "@/lib/cyber/reference";
import { mergeProgress } from "@/lib/progress/merge";
import {
  useProgress,
  emptyProgress,
  sanitizeProgress,
} from "@/lib/progress/store";

const read = (file: string) => readFileSync(file, "utf8");
const sources = readdirSync("course")
  .filter((x) => x.endsWith(".json"))
  .flatMap((x) => JSON.parse(read("course/" + x)));
const slugs = [...new Set(cyber.map((e) => e.scene.slug.split("/")[0]))];
test("54 authored lessons and supplements map to native IDs and six boss exams", () => {
  expect(cyber).toHaveLength(54);
  expect(new Set(cyber.map((e) => e.id)).size).toBe(54);
  expect(cyber.map((e) => e.scene.source).sort()).toEqual(
    sources.map((m) => m.id).sort(),
  );
  expect(slugs.map((s) => examFor(s).length)).toEqual([22, 20, 12, 12, 5, 4]);
  for (const [i, e] of cyber.entries()) {
    const d = e.scene;
    const m = sources.find((m) => m.id === d.source);
    expect(d.prerequisites).toEqual(m.prerequisites);
    expect(d.prerequisites).toEqual(i ? [cyber[i - 1].scene.source] : []);
    const original = read("guided/phase-" + m.phase + "/" + m.id + ".md");
    for (const o of d.options)
      expect(original).toContain(
        "- " + o.text + " — " + (o.correct ? "benar" : "belum tepat"),
      );
    const mdx = read(
      "content/lessons/cyber/0" +
        m.phase +
        "-" +
        d.slug.replace("/", "/" + m.id.slice(-2) + "-") +
        ".mdx",
    );
    expect(mdx).toContain('<Exercise id="' + e.id + '"');
    expect(mdx).toContain('<CyberScene id="' + e.id + '"');
    expect(mdx).toContain("<Recap>");
    expect(mdx).not.toMatch(/TryIt|TODO|Joni menunjuk/);
    for (const r of reference(d.source))
      for (const [, label] of r.tokens) expect(label).toBeTruthy();
    for (const q of d.questions) {
      expect(grade(q, q.model).score).toBe(2);
      for (const raw of [
        "",
        "asdf xyz",
        "kucing menari di bulan",
        "tidak " + q.model,
        "mungkin " + q.model,
      ])
        expect(grade(q, raw).score, q.question + " / " + raw).not.toBe(2);
    }
  }
  expect(scene.safeParse({ ...cyber[0].scene, options: [] }).success).toBe(
    false,
  );
});
test("short answers, negation, paraphrases, typo and uncertain cases", () => {
  const questions = cyber.flatMap((e) => e.scene.questions);
  expect(
    grade(
      questions.find((q) => q.model.startsWith("403 pada"))!,
      "403",
    ).score,
  ).toBe(2);
  for (const q of questions) expect(grade(q, "asal").score).toBe(0);
  const permission = cyber[0].scene.questions[1];
  expect(grade(permission, "Tidak perlu izin").score).toBe(0);
  expect(grade(permission, "Tidak, perlu izin").score).toBe(2);
  expect(grade(permission, "Tidak, butuh persetujuan").score).toBe(2);
  const white = cyber[0].scene.questions[0];
  for (const [text, expected] of [
    ["hacker baik", 1],
    ["hacker yang baik", 1],
    ["hacker etis yang menguji dengan izin", 2],
    ["hacker yang menguji tanpa izin", 0],
    ["Pengujian  ETIS, dengan IZIN!", 2],
    ["An ethical tester with permission", 2],
    ["hacker etis yang menguji dengan izinn", 2],
    ["hacker etis yang menguji dengan izin dan tanpa izin", 0],
    ["hacker etis izin", 1],
    ["tidak tahu", 0],
    ["mungkin hacker baik", "needs_review"],
    ["apel", 0],
  ] as const)
    expect(grade(white, text).score, text).toBe(expected);
  expect(
    grade(
      cyber[13].scene.questions[0],
      "PUT memperbarui sebagian, PATCH mengganti",
    ).score,
  ).toBe(0);
});
test("saved Cyber answers and boss wins merge without paying twice or changing other settings", () => {
  const s = useProgress.getState();
  s.reset();
  s.setDisplayName("Nia");
  s.completeLesson("html/old", []);
  const old = useProgress.getState();
  const id = cyber[0].id,
    key = "cyber/" + cyber[0].scene.slug;
  expect(s.recordExercise(id, true, 30)).toBe(30);
  s.completeLesson(key, [key]);
  s.defeatBoss("cyber/foundation");
  const saved = sanitizeProgress(
    JSON.parse(JSON.stringify(useProgress.getState())),
  );
  s.reset();
  useProgress.setState(mergeProgress(old, saved));
  expect(s.recordExercise(id, false, 30)).toBe(0);
  expect(s.recordExercise(id, true, 30)).toBe(0);
  expect(s.completeLesson(key, [key])).toBe(0);
  expect(s.defeatBoss("cyber/foundation")).toBe(0);
  expect(useProgress.getState()).toMatchObject({
    displayName: "Nia",
    avatar: old.avatar,
    completedLessons: saved.completedLessons,
    xp: saved.xp,
  });
  useProgress.setState(emptyProgress());
});

test("negative decisions never use success icons", async () => {
  const { diagramIcon } = await import("@/components/cyber/Diagram");
  for (const label of [
    "Isi tak cocok",
    "Tidak tersedia",
    "Akses ditolak",
    "Edit tanpa izin",
  ])
    expect(diagramIcon(label)).toBe("cross");
  for (const label of ["Identitas cocok", "Alamat tersedia", "Sehat"])
    expect(diagramIcon(label)).toBe("check");
});

test("guided misconceptions never pass as written answers", () => {
  const conflicts: string[] = [];
  for (const { scene } of cyber) {
    const pairs = practice[scene.source];
    expect(pairs).toHaveLength(scene.questions.length);
    scene.questions.forEach((question, i) => {
      const [wrong, clue] = pairs[i];
      expect(clue.trim()).toBeTruthy();
      expect(wrong.trim()).toBeTruthy();
      if (grade(question, wrong).score === 2)
        conflicts.push(scene.source + " " + question.question + " " + wrong);
    });
  }
  expect(conflicts).toEqual([]);
});
