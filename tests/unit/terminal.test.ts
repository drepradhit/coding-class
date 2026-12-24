import { complete, createShell, HOME, lookup, run } from "@/lib/terminal/shell";
import { en } from "@/lib/i18n/en";

const start = () => createShell({ Documents: {}, toko: { "index.html": "halo" } });
const play = (...cmds: string[]) => cmds.reduce((s, c) => run(s, c).shell, start());
const texts = (cmd: string, s = start()) => run(s, cmd).lines.map((l) => l.text);

test("navigates and lists", () => {
  expect(texts("pwd")).toEqual([HOME]);
  expect(texts("ls")).toEqual(["Documents  toko"]);
  expect(play("cd toko").cwd).toBe(HOME + "/toko");
  expect(play("cd ./toko/", "cd ..").cwd).toBe(HOME);
  expect(play("cd toko", "cd -").cwd).toBe(HOME);
  expect(play("cd toko", "cd").cwd).toBe(HOME);
});

test("ls hides dotfiles until asked and shows details", () => {
  const s = play("touch .env");
  expect(texts("ls", s)).toEqual(["Documents  toko"]);
  expect(texts("ls -a", s)).toEqual([".  ..  .env  Documents  toko"]);
  expect(texts("ls -la toko", s).join("\n")).toMatch(/^-rw.*index\.html$/m);
  expect(texts("ls toko/index.html", s)).toEqual(["toko/index.html"]);
});

test("creates, writes, copies, moves and removes", () => {
  const s = play(
    "mkdir -p a/b",
    'echo "satu dua" > a/x.txt',
    "echo tiga >> a/x.txt",
    "cp a/x.txt a/b",
    "mv a/x.txt a/y.txt",
    "rm toko/index.html",
  );
  expect(lookup(s, "a/y.txt")).toBe("satu dua\ntiga\n");
  expect(lookup(s, "a/b/x.txt")).toBe("satu dua\ntiga\n");
  expect(lookup(s, "a/x.txt")).toBeUndefined();
  expect(lookup(s, "toko/index.html")).toBeUndefined();
});

test("does not mutate the previous shell", () => {
  const s = start();
  run(s, "rm -r toko");
  expect(lookup(s, "toko")).toBeTruthy();
});

test("&& stops at the first failure", () => {
  const r = run(start(), "cd nope && mkdir x");
  expect(r.ok).toBe(false);
  expect(lookup(r.shell, "x")).toBeUndefined();
  expect(run(start(), "mkdir x && cd x").ran).toEqual(["mkdir", "cd"]);
});

test("errors look real and explain the cause", () => {
  const r = run(start(), "cd tokoo");
  expect(r.lines[0]).toEqual({ kind: "error", text: "cd: no such file or directory: tokoo" });
  expect(r.lines[1]!.kind).toBe("help");
  expect(r.lines[1]!.text).toContain("`toko`");
  expect(texts("mkdr css")[1]).toContain("`mkdir`");
  expect(texts("rm toko")[0]).toBe("rm: toko: is a directory");
  expect(texts("rm toko")[1]).toContain("`rm -r toko`");
  expect(texts("cd..")[1]).toContain("`cd ..`");
  expect(texts("Cd toko")[1]).toContain("`cd`");
  expect(texts("mkdir toko")[0]).toBe("mkdir: toko: File exists");
  expect(texts("git status")[0]).not.toContain("not found");
});

test("every failure comes with an explanation in both languages", () => {
  const bad = [
    "cd tokoo", "cd toko/index.html", "cd a b", "mkdir", "mkdir x/y", "mkdir -z a", "touch", "touch x/y.txt",
    "rm", "rm nope", "rm toko", "cat", "cat toko", "cat nope", "cp a", "cp nope x", "cp toko x", "mv a", "mv nope x",
    "mv toko toko", "ls nope", "ls -z", "echo a >", "echo a > x/y", 'echo "a', "rm -rf ~", "git status", "apaini", "cd toko &&", "ls ; cat", "cat constructor",
  ];
  for (const cmd of bad)
    for (const text of [undefined, en.terminal]) {
      const r = run(start(), cmd, text);
      expect(r.ok, cmd).toBe(false);
      expect(r.lines.at(-1), cmd).toMatchObject({ kind: "help", text: expect.stringMatching(/\S/) });
    }
});

test("tolerates pasted prompts and curly quotes", () => {
  expect(play("$ mkdir css")).toEqual(play("mkdir css"));
  expect(lookup(play("mkdir “foto lama”"), "foto lama")).toEqual({});
  expect(run(start(), "   ")).toMatchObject({ ok: true, lines: [], ran: [] });
});

test("moves out of a deleted or renamed working directory and protects home", () => {
  expect(play("cd toko", "rm -r ../toko").cwd).toBe(HOME);
  expect(play("cd toko", "mv ../toko ../kue").cwd).toBe(HOME + "/kue");
  expect(run(start(), "rm -rf ~").ok).toBe(false);
  expect(run(start(), "rm -rf /").ok).toBe(false);
  expect(run(start(), "mv ~ /tmp").ok).toBe(false);
});

test("never copies or moves a folder into itself", () => {
  expect(run(start(), "mv toko toko/dalam").ok).toBe(false);
  expect(run(start(), "cp -r toko toko/dalam").ok).toBe(false);
});

test("copying a file onto itself keeps it", () => {
  const r = run(start(), "cp toko/index.html toko");
  expect(r.ok).toBe(false);
  expect(lookup(r.shell, "toko/index.html")).toBe("halo");
});

test("Tab completes one match and lists several", () => {
  expect(complete(start(), "cd to")).toEqual({ value: "cd toko/", options: [] });
  expect(complete(play("mkdir tokyo"), "cd to").options).toEqual(["toko", "tokyo"]);
  expect(complete(start(), "mkd").value).toBe("mkdir ");
  expect(complete(start(), "cat toko/in").value).toBe("cat toko/index.html ");
  expect(complete(start(), "cd zz")).toEqual({ value: "cd zz", options: [] });
});
