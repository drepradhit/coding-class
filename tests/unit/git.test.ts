import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createShell, prepare, run } from "@/lib/terminal/shell";
import { failing } from "@/lib/terminal/steps";

const START = ['git config --global user.name "Budi"', "git config --global user.email budi@contoh.com", "git config --global init.defaultBranch main", "mkdir resep", "cd resep", "git init"];
const FIRST = [...START, 'echo "Kopi 15000" > menu.txt', "git add menu.txt", 'git commit -m "Tambah menu"'];
const URL = "https://github.com/budi/resep.git";

/** Every scenario runs in this lab and in the real Git, and must print the same. */
const scenarios: Record<string, string[]> = {
  "first commit": [...START, "git status", "touch kosong.txt", 'echo "Kopi 15000" > menu.txt', "git status", "git status -s", "git add menu.txt", "git status", 'git commit -m "Tambah menu"', "git status", "git add .", 'git commit -m "Tambah file kosong"', "git log", "git log --oneline"],
  "nothing to commit": [...FIRST, 'git commit -m "Lagi"', 'echo "Teh" >> menu.txt', 'git commit -m "Lagi"', "git add tidak-ada.txt", "git add"],
  "folders": [...FIRST, "mkdir foto foto/besar", "touch foto/a.txt foto/besar/b.txt", "git status", "git add foto/a.txt", "git status", "git add .", 'git commit -m "Foto"', "rm foto/a.txt", "git status", "git add .", "git status -s", 'git commit -m "Hapus foto"'],
  "diff and show": [...FIRST, 'echo "Teh 8000" >> menu.txt', "git diff", "git add menu.txt", "git diff", "git diff --staged", 'echo "Roti 12000" >> menu.txt', "git status", "git status -s", 'git commit -am "Tambah teh dan roti"', "git show", "git diff HEAD~1 HEAD", "git log --oneline -1", "git log --oneline menu.txt"],
  "restore": [...FIRST, 'echo "salah" > menu.txt', "git status -s", "git restore menu.txt", "cat menu.txt", 'echo "Teh" >> menu.txt', "git add menu.txt", "git restore --staged menu.txt", "git status", "git restore tidak-ada.txt", 'git commit -am "Teh"', "git restore --source HEAD~1 menu.txt", "git diff"],
  "reset": [...FIRST, 'echo "Teh" >> menu.txt', 'git commit -am "Teh"', "git reset --soft HEAD~1", "git status -s", 'git commit -m "Teh lagi"', "git reset HEAD~1", "git status -s", "git reset --hard", "cat menu.txt", "git reset --hard HEAD~5"],
  "revert": [...FIRST, 'echo "Teh" >> menu.txt', 'git commit -am "Teh"', "git revert --no-edit HEAD", "cat menu.txt", "git log --oneline"],
  "amend": [...FIRST, 'git commit --amend -m "Tambah menu kopi"', "git log --oneline"],
  "ignore": [...FIRST, "touch rahasia.env", "mkdir node_modules", "touch node_modules/a.js catatan.log", 'echo "rahasia.env" > .gitignore', 'echo "node_modules/" >> .gitignore', 'echo "*.log" >> .gitignore', "git status", "git add .", "git status -s", "git add rahasia.env"],
  "stop tracking": [...FIRST, "touch rahasia.env", "git add .", 'git commit -m "Ups"', "git rm --cached rahasia.env", "git status", "ls"],
  "branches": [...FIRST, "git branch", "git branch minuman", "git branch", "git switch minuman", 'echo "Teh" >> menu.txt', 'git commit -am "Teh"', "git switch main", "cat menu.txt", "git branch -d minuman", "git merge minuman", "git branch -d minuman", "git switch -c promo", "git switch promo", "git switch tidak-ada", "git branch -d promo", "git switch -c promo", "git branch -m diskon", "git branch"],
  "merge commit": [...FIRST, "git switch -c promo", "touch promo.txt", "git add .", 'git commit -m "Promo"', "git switch main", 'echo "Teh" >> menu.txt', 'git commit -am "Teh"', "git merge promo --no-edit", "ls", "git log --oneline -1", "git merge promo"],
  "merge two parts of a file": [...START, 'echo "a" > f', 'echo "b" >> f', 'echo "c" >> f', 'echo "d" >> f', 'echo "e" >> f', "git add .", 'git commit -m "Awal"', "git switch -c lain", 'echo "a" > f', 'echo "b" >> f', 'echo "c" >> f', 'echo "d" >> f', 'echo "E" >> f', 'git commit -am "Bawah"', "git switch main", 'echo "A" > f', 'echo "b" >> f', 'echo "c" >> f', 'echo "d" >> f', 'echo "e" >> f', 'git commit -am "Atas"', "git merge lain --no-edit", "cat f"],
  "conflict": [...FIRST, "git switch -c promo", 'echo "Kopi 12000" > menu.txt', 'git commit -am "Promo"', "git switch main", 'echo "Kopi 18000" > menu.txt', 'git commit -am "Naik"', "git merge promo", "cat menu.txt", "git status", "git status -s", 'git commit -m "Coba"', "git merge --abort", "cat menu.txt", "git merge promo", 'echo "Kopi 13000" > menu.txt', "git add menu.txt", "git status", 'git commit -m "Gabung promo"', "git status", "git log --oneline"],
  "work in the way": [...FIRST, "git switch -c promo", 'echo "Teh" > menu.txt', 'git commit -am "Teh"', "git switch main", 'echo "Roti" > menu.txt', "git switch promo", "git stash", "git status", "git stash list", "git switch promo", "git switch main", "git stash pop", "cat menu.txt", "git stash pop"],
  "remote": [`git init -q --bare ${URL}`, ...FIRST, "git push", `git remote add origin ${URL}`, `git remote add origin ${URL}`, "git remote -v", "git push", "git push -u origin main", "git status", 'echo "Teh" >> menu.txt', 'git commit -am "Teh"', "git status", "git push", "git push", "git push origin tidak-ada", "cd ..", `git clone -q ${URL} teman`, "cd teman", "ls", 'echo "Roti" >> menu.txt', 'git commit -am "Roti"', "git push", "cd ../resep", 'echo "Susu" > susu.txt', "git add .", 'git commit -m "Susu"', "git push", "git fetch", "git status", "git pull --no-rebase --no-edit", "git push", "git log --oneline -2", "git branch -a", "cd ../teman", "git pull", "git status", "git switch -c baru", "git push -u origin baru", "cd ../resep", "git fetch", "git switch baru", 'echo "Tart" >> menu.txt', 'git commit -am "Tart"', "git switch main", "git branch -d baru", "git switch baru", "git push", "git switch main", "git branch -d baru"],
  "no repo": ["git status", "git frobnicate"],
};

const mask = (text: string, home: string, top: string) =>
  text
    .replaceAll("/private" + top, "~")
    .replaceAll(top, "~")
    .replaceAll(home, "~")
    .replaceAll("file://~/remotes/resep", URL.replace(".git", ""))
    // Printed on another stream, so its place differs when captured.
    .replace(/^U\t.*\n?|^branch .* set up to track .*\n?/gm, "")
    .replace(/\b[0-9a-f]{40}\b|\b[0-9a-f]{7}\b/g, "HASH")
    .replace(/^ ?Date: .*$/gm, "Date")
    // Advice and progress that the lab leaves out or words that depend on the network.
    .replace(/, origin\/HEAD|^ +remotes\/origin\/HEAD.*\n/gm, "")
    .replace(/^hint: .*\n?/gm, "")
    .replace(/[ \t]+$/gm, "")
    .trimEnd();

test.each(Object.entries(scenarios))("same output as the real Git: %s", (_, commands) => {
  const top = mkdtempSync(join(tmpdir(), "cc-git-"));
  const env = { PATH: process.env.PATH, HOME: top, GIT_CONFIG_NOSYSTEM: "1", LC_ALL: "C", GIT_TERMINAL_PROMPT: "0", GIT_EDITOR: "true", GIT_CONFIG_COUNT: "1", GIT_CONFIG_KEY_0: "log.decorate", GIT_CONFIG_VALUE_0: "short", GIT_ALLOW_PROTOCOL: "file" } as unknown as NodeJS.ProcessEnv;
  let shell = createShell({});
  let cwd = top;
  try {
    for (const command of commands) {
      const real = command.replaceAll(`--bare ${URL}`, `--bare ${top}/remotes/resep.git -b main`).replaceAll(URL, `file://${top}/remotes/resep.git`);
      const r = spawnSync("sh", ["-c", `${real} 2>&1; pwd > "$HOME/.cwd"; exit`], { cwd, env, encoding: "utf8" });
      cwd = spawnSync("cat", [join(top, ".cwd")], { encoding: "utf8" }).stdout.trim();
      const mine = run(shell, command);
      shell = mine.shell;
      if (!command.startsWith("git")) continue;
      const out = mine.lines.filter((l) => l.kind !== "help").map((l) => l.text).join("\n");
      const [lab, git] = [mask(out, "/home/budi", top), mask(r.stdout, "/home/budi", top)];
      // The lab gives its own advice after an error, so it may stop before the real Git does.
      expect(`$ ${command}\n${lab}`).toBe(`$ ${command}\n${!mine.ok && lab && git.startsWith(lab) ? lab : git}`);
    }
  } finally {
    rmSync(top, { recursive: true, force: true });
  }
}, 60_000);

test("errors say what to do next", () => {
  const help = (setup: string[], command: string) => run(prepare({ files: {}, setup }), command).lines.at(-1)!;
  expect(help([], "git status")).toMatchObject({ kind: "help", text: expect.stringContaining("git init") });
  expect(help(["git init"], "touch a && git add . && git commit -m halo").text).toContain("user.name");
  expect(help([], "git comit").text).toContain("comit");
});

test("checks read the repository", () => {
  const shell = prepare({ files: {}, setup: FIRST });
  const left = (c: Parameters<typeof failing>[0][number]) => failing([c], shell, []).length;
  expect(left({ git: "resep", commits: 1 })).toBe(0);
  expect(left({ git: "resep", commits: 2 })).toBe(1);
  expect(left({ git: "resep", clean: true })).toBe(0);
  expect(left({ git: "resep", last: "tambah menu" })).toBe(0);
  expect(left({ git: "resep", on: "promo" })).toBe(1);
  expect(left({ git: "resep", pushed: true })).toBe(1);
  expect(left({ git: "lain" })).toBe(1);
});
