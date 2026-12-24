import { fill } from "../i18n/locale";
import { HOME, lookup, resolve, type Context, type Shell, type Tree } from "./shell";

/** File contents by path from the repository's top folder. */
type Files = Record<string, string>;
type Commit = { id: string; n: number; message: string; author: string; parents: string[]; files: Files };
type Bare = { commits: Record<string, Commit>; branches: Record<string, string> };
type Repo = Bare & {
  /** A branch name, or a commit id when no branch is checked out. */
  head: string;
  index: Files;
  remotes: Record<string, string>;
  tracking: Record<string, string>;
  upstream: Record<string, string>;
  tags: Record<string, string>;
  stash: { message: string; files: Files; base: string }[];
  reflog: { id: string; text: string }[];
  merging?: { id: string; name: string; conflicts: string[] };
};
type Git = { ctx: Context; top: string; repo: Repo };

const REMOTES = "/remotes";
const remotePath = (url: string) => `${REMOTES}/${url.replace(/^https?:\/\/|^git@|\.git$/g, "").replace(/[/:]/g, "_")}`;
const own = <T>(record: Record<string, T>, key: string) => (Object.hasOwn(record, key) ? record[key] : undefined);

// ---------- text ----------
const split = (text: string) => (text ? text.replace(/\n$/, "").split("\n") : []);

type Op = { kind: " " | "-" | "+"; text: string };
function ops(a: string[], b: string[]) {
  const lcs = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) lcs[i]![j] = a[i] === b[j] ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!);
  const out: Op[] = [];
  for (let i = 0, j = 0; i < a.length || j < b.length; )
    if (i < a.length && j < b.length && a[i] === b[j]) {
      out.push({ kind: " ", text: a[i++]! });
      j++;
    } else if (j >= b.length || (i < a.length && lcs[i + 1]![j]! >= lcs[i]![j + 1]!)) out.push({ kind: "-", text: a[i++]! });
    else out.push({ kind: "+", text: b[j++]! });
  return out;
}

function patch(path: string, a: string | undefined, b: string | undefined) {
  const list = ops(split(a ?? ""), split(b ?? ""));
  const out = [`diff --git a/${path} b/${path}`];
  if (a === undefined) out.push("new file mode 100644");
  if (b === undefined) out.push("deleted file mode 100644");
  out.push(`index ${a === undefined ? "0000000" : hash(a).slice(0, 7)}..${b === undefined ? "0000000" : hash(b).slice(0, 7)}${a === undefined || b === undefined ? "" : " 100644"}`);
  if (!list.length) return out;
  out.push(a === undefined ? "--- /dev/null" : `--- a/${path}`, b === undefined ? "+++ /dev/null" : `+++ b/${path}`);
  const near = list.map((_, i) => list.slice(Math.max(0, i - 3), i + 4).some((o) => o.kind !== " "));
  for (let i = 0, x = 0, y = 0; i < list.length; ) {
    const hunk: Op[] = [];
    const [fromX, fromY] = [x, y];
    while (i < list.length && near[i]) {
      const op = list[i++]!;
      hunk.push(op);
      if (op.kind !== "+") x++;
      if (op.kind !== "-") y++;
    }
    if (hunk.length) {
      const side = (start: number, end: number) => (end - start === 1 ? `${end}` : `${end === start ? start : start + 1},${end - start}`);
      out.push(`@@ -${side(fromX, x)} +${side(fromY, y)} @@`, ...hunk.map((o) => o.kind + o.text));
    } else {
      i++;
      x++;
      y++;
    }
  }
  return out;
}

const changed = (a: Files, b: Files) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((p) => own(a, p) !== own(b, p)).sort();
const patches = (a: Files, b: Files, only: (path: string) => boolean = () => true) => changed(a, b).filter(only).flatMap((p) => patch(p, own(a, p), own(b, p)));

function summary(a: Files, b: Files, table: boolean) {
  const rows = changed(a, b).map((path) => {
    const list = ops(split(own(a, path) ?? ""), split(own(b, path) ?? ""));
    return { path, plus: list.filter((o) => o.kind === "+").length, minus: list.filter((o) => o.kind === "-").length };
  });
  if (!rows.length) return [];
  const plus = rows.reduce((n, r) => n + r.plus, 0);
  const minus = rows.reduce((n, r) => n + r.minus, 0);
  const wide = Math.max(...rows.map((r) => r.path.length));
  const digits = Math.max(...rows.map((r) => String(r.plus + r.minus).length));
  const count = (n: number, word: string, sign: string) => `${n} ${word}${n === 1 ? "" : "s"}(${sign})`;
  return [
    ...(table ? rows.map((r) => ` ${r.path.padEnd(wide)} | ${String(r.plus + r.minus).padStart(digits)} ${"+".repeat(r.plus)}${"-".repeat(r.minus)}`.trimEnd()) : []),
    ` ${rows.length} file${rows.length === 1 ? "" : "s"} changed${plus || !minus ? `, ${count(plus, "insertion", "+")}` : ""}${minus || !plus ? `, ${count(minus, "deletion", "-")}` : ""}`,
    ...rows.flatMap((r) => (own(a, r.path) === undefined ? [` create mode 100644 ${r.path}`] : own(b, r.path) === undefined ? [` delete mode 100644 ${r.path}`] : [])),
  ];
}

/** Line-by-line three-way merge; `null` marks a spot both sides changed differently. */
function merge3(base: string[], ours: string[], theirs: string[], label: string) {
  const pair = (other: string[]) => {
    const map = new Map<number, number>();
    let [i, j] = [0, 0];
    for (const { kind } of ops(base, other)) {
      if (kind === " ") map.set(i, j);
      if (kind !== "+") i++;
      if (kind !== "-") j++;
    }
    return map;
  };
  const [mine, yours] = [pair(ours), pair(theirs)];
  const out: string[] = [];
  let clash = false;
  for (let i = 0, x = 0, y = 0; i < base.length || x < ours.length || y < theirs.length; ) {
    if (i < base.length && mine.get(i) === x && yours.get(i) === y) {
      out.push(base[i++]!);
      x++;
      y++;
      continue;
    }
    let k = i;
    while (k < base.length && !(mine.has(k) && yours.has(k))) k++;
    const [endX, endY] = [k < base.length ? mine.get(k)! : ours.length, k < base.length ? yours.get(k)! : theirs.length];
    const [b, o, t] = [base.slice(i, k), ours.slice(x, endX), theirs.slice(y, endY)].map((l) => l.join("\n"));
    if (o === t || t === b) out.push(...ours.slice(x, endX));
    else if (o === b) out.push(...theirs.slice(y, endY));
    else {
      clash = true;
      out.push("<<<<<<< HEAD", ...ours.slice(x, endX), "=======", ...theirs.slice(y, endY), ">>>>>>> " + label);
    }
    [i, x, y] = [k, endX, endY];
  }
  return { text: out.length ? out.join("\n") + "\n" : "", clash };
}

/** Looks like a commit id and is the same on every device; it is not a real SHA-1. */
function hash(text: string) {
  return [1, 2, 3, 4, 5]
    .map((seed) => {
      let h = 2166136261 ^ (seed * 0x9e3779b1);
      for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
      h = Math.imul(h ^ (h >>> 15), 2246822519);
      return ((h ^ (h >>> 13)) >>> 0).toString(16).padStart(8, "0");
    })
    .join("");
}
const short = (id: string) => id.slice(0, 7);

// ---------- files ----------
function flatten(tree: Tree, prefix = "", out: Files = {}) {
  for (const [name, node] of Object.entries(tree))
    if (name === ".git") continue;
    else if (typeof node === "string") out[prefix + name] = node;
    else flatten(node, `${prefix}${name}/`, out);
  return out;
}
const work = ({ ctx, top }: Git) => flatten(lookup(ctx.shell, top) as Tree);

function put({ ctx, top }: Pick<Git, "ctx" | "top">, path: string, content: string | undefined) {
  const parts = path.split("/");
  const trail = [lookup(ctx.shell, top) as Tree];
  for (const part of parts.slice(0, -1)) {
    const folder = trail.at(-1)!;
    if (typeof own(folder, part) !== "object") folder[part] = {};
    trail.push(folder[part] as Tree);
  }
  const name = parts.at(-1)!;
  if (content !== undefined) trail.at(-1)![name] = content;
  else {
    delete trail.at(-1)![name];
    // Git does not keep empty folders.
    for (let i = parts.length - 2; i >= 0; i--) if (!Object.keys(trail[i + 1]!).length) delete trail[i]![parts[i]!];
  }
}

function folder(ctx: Context, path: string) {
  put({ ctx, top: "/" }, path.slice(1) + "/.keep", "");
  delete (lookup(ctx.shell, path) as Tree)[".keep"];
}

function ignored(git: Git) {
  const rules = split(own(work(git), ".gitignore") ?? "")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const folder = l.endsWith("/");
      const body = l.replace(/^\/|\/$/g, "").replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*\/?/g, ".*").replace(/(?<!\.)\*/g, "[^/]*");
      return new RegExp(`${l.replace(/\/$/, "").includes("/") ? "^" : "(^|/)"}${body}${folder ? "/" : "(/|$)"}`);
    });
  return (path: string) => rules.some((r) => r.test(path));
}

// ---------- repository ----------
const parse = <T>(text: string) => JSON.parse(text) as T;

/** The nearest folder above `cwd` that has a `.git`. */
function findTop(shell: Shell, from = shell.cwd) {
  for (let path = resolve(shell, from); ; path = path.slice(0, path.lastIndexOf("/")) || "/") {
    if (typeof lookup(shell, path + "/.git/repo") === "string") return path;
    if (path === "/") return null;
  }
}
const load = (shell: Shell, top: string) => parse<Repo>(lookup(shell, top + "/.git/repo") as string);

function save({ ctx, top, repo }: Git) {
  const folder = lookup(ctx.shell, top) as Tree;
  folder[".git"] = { HEAD: own(repo.branches, repo.head) !== undefined || !own(repo.commits, repo.head) ? `ref: refs/heads/${repo.head}\n` : repo.head + "\n", repo: JSON.stringify(repo) };
}

const headId = (repo: Repo) => own(repo.branches, repo.head) ?? (own(repo.commits, repo.head) ? repo.head : undefined);
const headFiles = (repo: Repo) => own(repo.commits, headId(repo) ?? "")?.files ?? {};
const detached = (repo: Repo) => own(repo.commits, repo.head) !== undefined && own(repo.branches, repo.head) === undefined;

function history(commits: Record<string, Commit>, from: (string | undefined)[]) {
  const seen = new Set<string>();
  const todo = from.filter((x) => x !== undefined);
  while (todo.length) {
    const id = todo.pop()!;
    if (seen.has(id) || !own(commits, id)) continue;
    seen.add(id);
    todo.push(...commits[id]!.parents);
  }
  return [...seen].map((id) => commits[id]!).sort((a, b) => b.n - a.n);
}
const contains = (commits: Record<string, Commit>, from: string | undefined, id: string | undefined) => history(commits, [from]).some((c) => c.id === id);

function config(shell: Shell) {
  const file = lookup(shell, HOME + "/.gitconfig");
  const out: Record<string, string> = {};
  let section = "";
  for (const line of split(typeof file === "string" ? file : "")) {
    const head = /^\[(.+)\]$/.exec(line.trim());
    const [, key, value] = /^\s*([\w-]+)\s*=\s*(.*)$/.exec(line) ?? [];
    if (head) section = head[1]!;
    else if (key) out[`${section}.${key}`.toLowerCase()] = value!;
  }
  return out;
}

function revision({ ctx, repo }: Git, name: string) {
  const [, word, steps] = /^(.*?)((?:~\d*|\^)*)$/.exec(name)!;
  const log = /^HEAD@\{(\d+)\}$/.exec(word!);
  let id: string | undefined =
    word === "HEAD" || word === "@" ? headId(repo) : log ? repo.reflog[Number(log[1])]?.id : (own(repo.branches, word!) ?? own(repo.tracking, word!) ?? own(repo.tags, word!));
  if (!id && /^[0-9a-f]{4,40}$/.test(word!)) id = Object.keys(repo.commits).find((x) => x.startsWith(word!));
  for (const step of steps!.match(/~\d*|\^/g) ?? []) for (let i = step.length > 1 ? Number(step.slice(1)) : 1; i > 0; i--) id = own(repo.commits, id ?? "")?.parents[0];
  if (!id) ctx.fail(`fatal: ambiguous argument '${name}': unknown revision or path not in the working tree.`, fill(ctx.t.gitRevision, name));
  return repo.commits[id!]!;
}

function commit(git: Git, message: string, parents: string[], note = "commit") {
  const { ctx, repo } = git;
  const who = config(ctx.shell);
  if (!who["user.name"] || !who["user.email"]) ctx.fail("Author identity unknown\n\n*** Please tell me who you are.", ctx.t.gitIdentity);
  // One clock for all copies, so a teammate's earlier commit stays earlier after a pull.
  const copies = Object.values((ctx.shell.root["remotes"] ?? {}) as Tree).map((text) => parse<Bare>(text as string));
  const n = Math.max(0, ...[repo, ...copies].flatMap((r) => Object.values(r.commits).map((c) => c.n))) + 1;
  const author = `${who["user.name"]} <${who["user.email"]}>`;
  const files = { ...repo.index };
  const made: Commit = { id: hash(JSON.stringify([message, parents, files, author, n])), n, message, author, parents, files };
  repo.commits[made.id] = made;
  moveHead(repo, made.id, `${note}: ${message.split("\n")[0]}`);
  return made;
}

function moveHead(repo: Repo, id: string, text: string) {
  if (detached(repo)) repo.head = id;
  else repo.branches[repo.head] = id;
  repo.reflog.unshift({ id, text });
}

/** Changes files and index to another commit, but never over work that is not committed. */
function checkout(git: Git, to: Files, action: string) {
  const { ctx, repo } = git;
  const from = headFiles(repo);
  const now = work(git);
  const paths = changed(from, to);
  const dirty = paths.filter((p) => (own(from, p) !== undefined || own(repo.index, p) !== undefined) && (own(now, p) !== own(from, p) || own(repo.index, p) !== own(from, p)) && own(now, p) !== own(to, p));
  if (dirty.length)
    ctx.fail(`error: Your local changes to the following files would be overwritten by ${action}:\n${dirty.map((p) => "\t" + p).join("\n")}\nPlease commit your changes or stash them before you ${action === "merge" ? "merge" : "switch branches"}.\nAborting`, fill(ctx.t.gitDirty, dirty[0]!));
  const blocked = paths.filter((p) => own(from, p) === undefined && own(repo.index, p) === undefined && own(now, p) !== undefined && own(now, p) !== own(to, p));
  if (blocked.length) ctx.fail(`error: The following untracked working tree files would be overwritten by ${action}:\n${blocked.map((p) => "\t" + p).join("\n")}\nAborting`, fill(ctx.t.gitUntracked, blocked[0]!));
  for (const p of paths) {
    put(git, p, own(to, p));
    if (own(to, p) === undefined) delete repo.index[p];
    else repo.index[p] = to[p]!;
  }
}

/** Applies the change from `base` to `theirs` on top of HEAD. Returns what Git prints and the files that clash. */
function combine(git: Git, base: Files, theirs: Files, label: string) {
  const ours = headFiles(git.repo);
  const to: Files = { ...ours };
  const clean: Files = { ...ours };
  const lines: string[] = [];
  const conflicts: string[] = [];
  for (const p of changed(base, theirs)) {
    const [b, o, t] = [own(base, p), own(ours, p), own(theirs, p)];
    if (o === t) continue;
    if (o === b) {
      if (t === undefined) delete to[p];
      else to[p] = t;
    } else if (o === undefined || t === undefined) {
      const [gone, kept] = o === undefined ? ["HEAD", label] : [label, "HEAD"];
      lines.push(`CONFLICT (modify/delete): ${p} deleted in ${gone} and modified in ${kept}.  Version ${kept} of ${p} left in tree.`);
      conflicts.push(p);
      to[p] = (o ?? t)!;
    } else {
      const { text, clash } = merge3(split(b ?? ""), split(o), split(t), label);
      lines.push(`Auto-merging ${p}`);
      if (clash) {
        lines.push(`CONFLICT (${b === undefined ? "add/add" : "content"}): Merge conflict in ${p}`);
        conflicts.push(p);
      }
      to[p] = text;
    }
    if (!conflicts.includes(p)) {
      if (to[p] === undefined) delete clean[p];
      else clean[p] = to[p]!;
    }
  }
  checkout(git, to, "merge");
  git.repo.index = clean;
  return { lines, conflicts };
}

function mergeCommit(git: Git, name: string, target: Commit, message: string): string[] {
  const { ctx, repo } = git;
  const now = headId(repo);
  if (now && contains(repo.commits, now, target.id)) return ["Already up to date."];
  if (!now || contains(repo.commits, target.id, now)) {
    const before = headFiles(repo);
    checkout(git, target.files, "merge");
    moveHead(repo, target.id, `merge ${name}: Fast-forward`);
    return [...(now ? [`Updating ${short(now)}..${short(target.id)}`] : []), "Fast-forward", ...summary(before, target.files, true)];
  }
  const mine = new Set(history(repo.commits, [now]).map((c) => c.id));
  const base = history(repo.commits, [target.id]).find((c) => mine.has(c.id));
  const before = headFiles(repo);
  const { lines, conflicts } = combine(git, base?.files ?? {}, target.files, name);
  if (conflicts.length) {
    repo.merging = { id: target.id, name: message, conflicts };
    save(git);
    ctx.fail("Automatic merge failed; fix conflicts and then commit the result.", fill(ctx.t.gitConflict, conflicts[0]!), lines);
  }
  commit(git, message, [now, target.id], `merge ${name}`);
  return [...lines, "Merge made by the 'ort' strategy.", ...summary(before, repo.index, true)];
}

// ---------- status ----------
const WORDS = { A: "new file:   ", M: "modified:   ", D: "deleted:    " } as const;
const kind = (a: string | undefined, b: string | undefined): keyof typeof WORDS => (a === undefined ? "A" : b === undefined ? "D" : "M");

function state(git: Git) {
  const { repo } = git;
  const now = work(git);
  const head = headFiles(repo);
  const skip = ignored(git);
  const clash = repo.merging?.conflicts ?? [];
  const tracked = Object.keys(repo.index);
  const loose = new Set<string>();
  for (const p of Object.keys(now)) {
    if (own(repo.index, p) !== undefined || clash.includes(p) || skip(p)) continue;
    // A folder without any tracked file is shown once, by its name.
    const parts = p.split("/");
    const at = parts.findIndex((_, i) => i < parts.length - 1 && !tracked.some((t) => t.startsWith(parts.slice(0, i + 1).join("/") + "/")));
    loose.add(at < 0 ? p : parts.slice(0, at + 1).join("/") + "/");
  }
  return {
    staged: changed(head, repo.index).filter((p) => !clash.includes(p)).map((p) => ({ p, k: kind(own(head, p), own(repo.index, p)) })),
    changed: tracked.filter((p) => !clash.includes(p) && own(now, p) !== repo.index[p]).sort().map((p) => ({ p, k: kind(repo.index[p], own(now, p)) })),
    loose: [...loose].sort(),
    clash,
  };
}

function versus(repo: Repo) {
  const name = own(repo.upstream, repo.head);
  const theirs = name && own(repo.tracking, name);
  if (!name || !theirs) return null;
  const [mine, remote] = [history(repo.commits, [headId(repo)]), history(repo.commits, [theirs])];
  return { name, ahead: mine.filter((c) => !remote.includes(c)).length, behind: remote.filter((c) => !mine.includes(c)).length };
}

/** Where the current branch stands compared with its remote branch. */
function position(repo: Repo) {
  const v = versus(repo);
  const some = (n: number) => `${n} commit${n === 1 ? "" : "s"}`;
  if (!v) return [];
  return v.ahead && v.behind
    ? [`Your branch and '${v.name}' have diverged,`, `and have ${v.ahead} and ${v.behind} different commits each, respectively.`, '  (use "git pull" if you want to integrate the remote branch with yours)']
    : v.ahead
      ? [`Your branch is ahead of '${v.name}' by ${some(v.ahead)}.`, '  (use "git push" to publish your local commits)']
      : v.behind
        ? [`Your branch is behind '${v.name}' by ${some(v.behind)}, and can be fast-forwarded.`, '  (use "git pull" to update your local branch)']
        : [`Your branch is up to date with '${v.name}'.`];
}

function status(git: Git, brief: boolean) {
  const { repo } = git;
  const s = state(git);
  if (brief) {
    const marks = new Map<string, [string, string]>();
    for (const { p, k } of s.staged) marks.set(p, [k, " "]);
    for (const { p, k } of s.changed) marks.set(p, [marks.get(p)?.[0] ?? " ", k]);
    for (const p of s.clash) marks.set(p, ["U", "U"]);
    return [...[...marks].sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, m]) => `${m.join("")} ${p}`), ...s.loose.map((p) => "?? " + p)];
  }
  const out = [detached(repo) ? `HEAD detached at ${short(repo.head)}` : `On branch ${repo.head}`];
  const place = position(repo);
  if (place.length) out.push(...place, "");
  const first = !headId(repo);
  if (first) out.push("", "No commits yet", "");
  if (repo.merging) out.push(...(s.clash.length ? ["You have unmerged paths.", '  (fix conflicts and run "git commit")', '  (use "git merge --abort" to abort the merge)', ""] : ["All conflicts fixed but you are still merging.", '  (use "git commit" to conclude merge)', ""]));
  const list = (rows: { p: string; k: keyof typeof WORDS }[]) => rows.map(({ p, k }) => `\t${WORDS[k]}${p}`);
  if (s.staged.length) out.push("Changes to be committed:", ...(repo.merging ? [] : [first ? '  (use "git rm --cached <file>..." to unstage)' : '  (use "git restore --staged <file>..." to unstage)']), ...list(s.staged), "");
  if (s.clash.length) out.push("Unmerged paths:", '  (use "git add <file>..." to mark resolution)', ...s.clash.map((p) => `\tboth modified:   ${p}`), "");
  if (s.changed.length)
    out.push(
      "Changes not staged for commit:",
      `  (use "git add${s.changed.some((c) => c.k === "D") ? "/rm" : ""} <file>..." to update what will be committed)`,
      '  (use "git restore <file>..." to discard changes in working directory)',
      ...list(s.changed),
      "",
    );
  if (s.loose.length) out.push("Untracked files:", '  (use "git add <file>..." to include in what will be committed)', ...s.loose.map((p) => "\t" + p), "");
  if (!s.staged.length && (!repo.merging || s.clash.length))
    out.push(
      s.changed.length || s.clash.length
        ? 'no changes added to commit (use "git add" and/or "git commit -a")'
        : s.loose.length
          ? 'nothing added to commit but untracked files present (use "git add" to track)'
          : first
            ? 'nothing to commit (create/copy files and use "git add" to track)'
            : "nothing to commit, working tree clean",
    );
  if (out.at(-1) === "") out.pop();
  return out;
}

// ---------- commands ----------
/** Splits options from names; anything not listed is refused with the list of what works. */
function options(ctx: Context, name: string, args: string[], plain: string[], valued: string[] = []) {
  const on = new Map<string, string>();
  const rest: string[] = [];
  const letters = plain.filter((f) => /^-[a-zA-Z]$/.test(f)).map((f) => f[1]!);
  for (let i = 0; i < args.length; i++) {
    let arg = args[i]!;
    if (arg === "--") {
      rest.push(...args.slice(i + 1));
      break;
    }
    if (!/^-./.test(arg)) {
      rest.push(arg);
      continue;
    }
    // -am "text" is -a -m "text"
    while (/^-[a-zA-Z]{2,}$/.test(arg) && letters.includes(arg[1]!)) {
      on.set("-" + arg[1], "");
      arg = "-" + arg.slice(2);
    }
    const [flag, glued] = arg.startsWith("--") && arg.includes("=") ? [arg.slice(0, arg.indexOf("=")), arg.slice(arg.indexOf("=") + 1)] : [arg];
    if (valued.includes(flag!)) {
      const value = glued ?? args[++i];
      if (value === undefined) ctx.fail(`error: switch \`${flag!.replace(/^-+/, "")}' requires a value`, fill(ctx.t.needValue, flag!));
      on.set(flag!, on.has(flag!) ? `${on.get(flag!)}\n\n${value}` : value!);
    } else if (/^-\d+$/.test(flag!) && valued.includes("-n")) on.set("-n", flag!.slice(1));
    else if (plain.includes(flag!)) on.set(flag!, "");
    else ctx.fail(`error: unknown option \`${flag!.replace(/^-+/, "")}'`, [...plain, ...valued].length ? fill(ctx.t.gitOption, flag!, name, [...plain, ...valued].map((f) => `\`${f}\``).join(", ")) : fill(ctx.t.noOptions, "git " + name));
  }
  return { on, rest, has: (...flags: string[]) => flags.some((f) => on.has(f)) };
}

/** Turns names typed in the current folder into the repository's own paths. */
function select({ ctx, top }: Git, names: string[], known: string[], shown: (name: string) => string, help: string) {
  const out = new Set<string>();
  for (const name of names) {
    const full = resolve(ctx.shell, name);
    const path = full === top ? "" : full.startsWith(top === "/" ? "/" : top + "/") ? full.slice(top === "/" ? 1 : top.length + 1) : null;
    const found = path === null ? [] : known.filter((p) => !path || p === path || p.startsWith(path + "/"));
    if (!found.length && path !== "") ctx.fail(shown(name), fill(help, name));
    for (const p of found) out.add(p);
  }
  return [...out];
}

const pathspec = (name: string) => `error: pathspec '${name}' did not match any file(s) known to git`;

function describe({ repo }: Git, c: Commit) {
  const at = Object.entries(repo.branches).filter(([, id]) => id === c.id).map(([b]) => b);
  const here = headId(repo) === c.id;
  const names = [
    ...(here ? [detached(repo) ? "HEAD" : `HEAD -> ${repo.head}`] : []),
    ...Object.entries(repo.tags).filter(([, id]) => id === c.id).map(([t]) => `tag: ${t}`),
    ...Object.entries(repo.tracking).filter(([, id]) => id === c.id).map(([t]) => t),
    ...at.filter((b) => !here || b !== repo.head),
  ];
  return names.length ? ` (${names.join(", ")})` : "";
}

/** Every commit is one hour after the last, so the output is the same for everyone. */
function when(c: Commit) {
  const [, day, date, month, time] = /^(\w+), 0?(\d+) (\w+) \d+ ([\d:]+)/.exec(new Date(Date.UTC(2026, 0, 5, 8 + c.n)).toUTCString())!;
  return `${day} ${month} ${date} ${time} 2026 +0700`;
}

function heading(git: Git, c: Commit) {
  return [
    `commit ${c.id}${describe(git, c)}`,
    ...(c.parents.length > 1 ? [`Merge: ${c.parents.map(short).join(" ")}`] : []),
    `Author: ${c.author}`,
    `Date:   ${when(c)}`,
    "",
    ...c.message.split("\n").map((l) => (l ? "    " + l : "")),
  ];
}
const bare = (shell: Shell, url: string) => {
  const text = lookup(shell, remotePath(url));
  return typeof text === "string" ? parse<Bare>(text) : null;
};

function reach(git: Git, name: string) {
  const { ctx, repo } = git;
  const url = own(repo.remotes, name);
  if (!url) return ctx.fail(`fatal: '${name}' does not appear to be a git repository\nfatal: Could not read from remote repository.`, fill(ctx.t.gitNoRemote, name));
  const remote = bare(ctx.shell, url);
  if (!remote) return ctx.fail(`remote: Repository not found.\nfatal: repository '${url}/' not found`, fill(ctx.t.gitNotFound, url));
  return { url, remote };
}

function fetch(git: Git, name: string) {
  const { repo } = git;
  const { url, remote } = reach(git, name);
  const out: string[] = [];
  for (const [b, id] of Object.entries(remote.branches)) {
    const key = `${name}/${b}`;
    const old = own(repo.tracking, key);
    if (old === id) continue;
    out.push(old ? `   ${short(old)}..${short(id)}  ${b.padEnd(10)} -> ${key}` : ` * [new branch]      ${b.padEnd(10)} -> ${key}`);
    repo.tracking[key] = id;
  }
  Object.assign(repo.commits, remote.commits);
  return out.length ? [`From ${url.replace(/\.git$/, "")}`, ...out] : [];
}

const fresh = (head: string): Repo => ({ commits: {}, branches: {}, head, index: {}, remotes: {}, tracking: {}, upstream: {}, tags: {}, stash: [], reflog: [] });

function init(ctx: Context, args: string[]) {
  const { on, rest, has } = options(ctx, "init", args, ["-q", "--bare"], ["-b", "--initial-branch"]);
  const { shell } = ctx;
  if (has("--bare")) {
    // Stands in for "New repository" on GitHub; used to prepare labs.
    ((shell.root["remotes"] ??= {}) as Tree)[remotePath(rest[0] ?? "").slice(REMOTES.length + 1)] = JSON.stringify({ commits: {}, branches: {} } satisfies Bare);
    return [];
  }
  const top = resolve(shell, rest[0] ?? ".");
  if (lookup(shell, top) === undefined) folder(ctx, top);
  if (typeof lookup(shell, top) === "string") ctx.fail(`fatal: cannot mkdir ${rest[0]}: File exists`, fill(ctx.t.notFolder, rest[0]!));
  if (lookup(shell, top + "/.git/repo") !== undefined) return [`Reinitialized existing Git repository in ${top}/.git/`];
  save({ ctx, top, repo: fresh(on.get("-b") ?? on.get("--initial-branch") ?? config(shell)["init.defaultbranch"] ?? "main") });
  return has("-q") ? [] : [`Initialized empty Git repository in ${top}/.git/`];
}

function clone(ctx: Context, args: string[]) {
  const { rest, has } = options(ctx, "clone", args, ["-q"]);
  const [url, into] = rest;
  if (!url) ctx.fail("fatal: You must specify a repository to clone.", fill(ctx.t.needName, "git clone", "https://github.com/budi/resep.git"));
  const name = into ?? url!.replace(/\/+$/, "").split("/").at(-1)!.replace(/\.git$/, "");
  const top = resolve(ctx.shell, name);
  const old = lookup(ctx.shell, top);
  if (old !== undefined && (typeof old === "string" || Object.keys(old).length)) ctx.fail(`fatal: destination path '${name}' already exists and is not an empty directory.`, fill(ctx.t.gitCloneExists, name));
  const remote = bare(ctx.shell, url!);
  if (!remote) ctx.fail(`Cloning into '${name}'...\nremote: Repository not found.\nfatal: repository '${url}/' not found`, fill(ctx.t.gitNotFound, url!));
  folder(ctx, top);
  const main = own(remote!.branches, "main") !== undefined ? "main" : (Object.keys(remote!.branches)[0] ?? "main");
  const git: Git = { ctx, top, repo: { ...fresh(main), commits: remote!.commits, remotes: { origin: url! } } };
  for (const [b, id] of Object.entries(remote!.branches)) git.repo.tracking["origin/" + b] = id;
  const id = own(remote!.branches, main);
  if (id) {
    checkout(git, remote!.commits[id]!.files, "checkout");
    git.repo.branches[main] = id;
    git.repo.upstream[main] = "origin/" + main;
    git.repo.reflog.unshift({ id, text: `clone: from ${url}` });
  }
  save(git);
  return has("-q") ? [] : [`Cloning into '${name}'...`, ...(id ? [] : ["warning: You appear to have cloned an empty repository."])];
}

function setting(ctx: Context, args: string[]) {
  const { rest, has } = options(ctx, "config", args, ["--global", "--list", "-l", "--get"]);
  const all = config(ctx.shell);
  if (has("--list", "-l")) return Object.entries(all).map(([k, v]) => `${k}=${v}`);
  const [key, value, extra] = rest;
  if (!key || !/^[\w-]+\.[\w.-]+$/.test(key)) return ctx.fail(`error: key does not contain a section: ${key ?? ""}`, ctx.t.gitConfig);
  if (extra !== undefined) ctx.fail("error: wrong number of arguments, should be from 1 to 2", ctx.t.gitConfigQuotes);
  if (value === undefined) return all[key.toLowerCase()] === undefined ? ctx.fail("", fill(ctx.t.gitConfigEmpty, key)) : [all[key.toLowerCase()]!];
  all[key.toLowerCase()] = value;
  const sections = Map.groupBy(Object.entries(all), ([k]) => k.slice(0, k.indexOf(".")));
  ctx.write(HOME + "/.gitconfig", [...sections].map(([s, rows]) => `[${s}]\n${rows.map(([k, v]) => `\t${k.slice(k.indexOf(".") + 1)} = ${v}\n`).join("")}`).join(""));
  return [];
}

function switchTo(git: Git, name: string, create: boolean, start?: string) {
  const { ctx, repo } = git;
  if (create) {
    if (own(repo.branches, name)) ctx.fail(`fatal: a branch named '${name}' already exists`, fill(ctx.t.gitBranchExists, name));
    if (!/^[\w][\w./-]*$/.test(name)) ctx.fail(`fatal: '${name}' is not a valid branch name`, ctx.t.gitBranchName);
    const id = start ? revision(git, start).id : headId(repo);
    if (id) {
      checkout(git, repo.commits[id]!.files, "checkout");
      repo.branches[name] = id;
      repo.reflog.unshift({ id, text: `checkout: moving from ${repo.head} to ${name}` });
    }
    repo.head = name;
    return [`Switched to a new branch '${name}'`];
  }
  if (name === repo.head) return [`Already on '${name}'`, ...position(repo)];
  const remote = own(repo.tracking, "origin/" + name);
  const tracked = own(repo.branches, name) === undefined && remote !== undefined;
  const id = own(repo.branches, name) ?? remote;
  if (!id) return ctx.fail(`fatal: invalid reference: ${name}`, fill(ctx.t.gitNoBranch, name, Object.keys(repo.branches).map((b) => `\`${b}\``).join(", ") || "-"));
  if (repo.merging) ctx.fail("fatal: cannot switch branch while merging", ctx.t.gitMerging);
  checkout(git, repo.commits[id]!.files, "checkout");
  if (tracked) {
    repo.branches[name] = id;
    repo.upstream[name] = "origin/" + name;
  }
  repo.reflog.unshift({ id, text: `checkout: moving from ${repo.head} to ${name}` });
  repo.head = name;
  return [...(tracked ? [`branch '${name}' set up to track 'origin/${name}'.`] : []), `Switched to ${tracked ? "a new " : ""}branch '${name}'`, ...(tracked ? [] : position(repo))];
}

const sub: Record<string, (git: Git, args: string[]) => string[]> = {
  status(git, args) {
    return status(git, options(git.ctx, "status", args, ["-s", "--short"]).has("-s", "--short"));
  },
  add(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "add", args, ["-A", "--all"]);
    if (!rest.length && !has("-A", "--all")) ctx.fail("Nothing specified, nothing added.", ctx.t.gitAdd);
    const now = work(git);
    const skip = ignored(git);
    const known = [...new Set([...Object.keys(now), ...Object.keys(repo.index), ...(repo.merging?.conflicts ?? [])])];
    const paths = select(git, rest.length ? rest : [git.top], known, (n) => `fatal: pathspec '${n}' did not match any files`, ctx.t.gitPath);
    for (const name of rest) {
      const only = select(git, [name], known, pathspec, ctx.t.gitPath);
      if (only.length && only.every((p) => skip(p) && own(repo.index, p) === undefined) && resolve(ctx.shell, name) !== git.top)
        ctx.fail(`The following paths are ignored by one of your .gitignore files:\n${name}`, fill(ctx.t.gitIgnored, name));
    }
    for (const p of paths) {
      if (skip(p) && own(repo.index, p) === undefined) continue;
      if (own(now, p) === undefined) delete repo.index[p];
      else repo.index[p] = now[p]!;
      if (repo.merging) repo.merging.conflicts = repo.merging.conflicts.filter((c) => c !== p);
    }
    return [];
  },
  commit(git, args) {
    const { ctx, repo } = git;
    const { on, rest, has } = options(ctx, "commit", args, ["-a", "--amend", "--no-edit", "-q"], ["-m", "--message"]);
    if (rest.length) ctx.fail(pathspec(rest[0]!), ctx.t.gitQuotes);
    const tip = own(repo.commits, headId(repo) ?? "");
    if (has("-a")) for (const { p, k } of state(git).changed) {
      if (k === "D") delete repo.index[p];
      else repo.index[p] = work(git)[p]!;
    }
    if (repo.merging?.conflicts.length) ctx.fail(`error: Committing is not possible because you have unmerged files.\nU\t${repo.merging.conflicts.join("\nU\t")}\nfatal: Exiting because of an unresolved conflict.`, fill(ctx.t.gitUnresolved, repo.merging.conflicts[0]!));
    const amend = has("--amend");
    if (amend && !tip) ctx.fail("fatal: You have nothing to amend.", ctx.t.gitNothing);
    const message = on.get("-m") ?? on.get("--message") ?? repo.merging?.name ?? (amend ? tip!.message : undefined);
    if (message === undefined || !message.trim()) return ctx.fail("Aborting commit due to empty commit message.", ctx.t.gitMessage);
    if (!amend && !repo.merging && !changed(headFiles(repo), repo.index).length) return ctx.fail(status(git, false).join("\n"), ctx.t.gitNothing);
    const parents = amend ? tip!.parents : [...(tip ? [tip.id] : []), ...(repo.merging ? [repo.merging.id] : [])];
    const before = own(repo.commits, parents[0] ?? "")?.files ?? {};
    const made = commit(git, message, parents, amend ? "commit (amend)" : parents.length ? "commit" : "commit (initial)");
    const merged = !!repo.merging;
    delete repo.merging;
    return has("-q") ? [] : [`[${detached(repo) ? "detached HEAD" : repo.head}${parents.length || amend ? "" : " (root-commit)"} ${short(made.id)}] ${message.split("\n")[0]}`, ...(amend ? [` Date: ${when(tip!)}`] : []), ...(merged ? [] : summary(before, made.files, false))];
  },
  log(git, args) {
    const { ctx, repo } = git;
    const { on, rest, has } = options(ctx, "log", args, ["--oneline", "--all", "-p", "--stat"], ["-n", "--author", "--grep"]);
    if (!headId(repo)) ctx.fail(`fatal: your current branch '${repo.head}' does not have any commits yet`, ctx.t.gitNoCommits);
    const isRev = (r: string) => /^HEAD|^@|[~^]/.test(r) || [repo.branches, repo.tracking, repo.tags].some((x) => own(x, r)) || Object.keys(repo.commits).some((id) => r.length > 3 && id.startsWith(r));
    const from = rest.filter((r) => !r.includes("..") && isRev(r)).map((r) => revision(git, r).id);
    const range = rest.find((r) => r.includes(".."))?.split("..");
    const paths = rest.filter((r) => !r.includes("..") && !isRev(r));
    const only = paths.length ? select(git, paths, Object.values(repo.commits).flatMap((c) => Object.keys(c.files)), (n) => `fatal: ambiguous argument '${n}': unknown revision or path not in the working tree.`, ctx.t.gitPath) : null;
    const hidden = range ? new Set(history(repo.commits, [revision(git, range[0] || "HEAD").id])) : null;
    const start = range ? [revision(git, range[1] || "HEAD").id] : has("--all") ? [headId(repo), ...Object.values(repo.branches), ...Object.values(repo.tracking)] : from.length ? from : [headId(repo)];
    const before = (c: Commit) => own(repo.commits, c.parents[0] ?? "")?.files ?? {};
    const list = history(repo.commits, start)
      .filter((c) => !hidden?.has(c) && (!only || only.some((p) => own(c.files, p) !== own(before(c), p))) && c.author.toLowerCase().includes((on.get("--author") ?? "").toLowerCase()) && c.message.includes(on.get("--grep") ?? ""))
      .slice(0, on.has("-n") ? Number(on.get("-n")) : undefined);
    const extra = (c: Commit) => (has("-p") ? ["", ...patches(before(c), c.files)] : has("--stat") ? ["", ...summary(before(c), c.files, true).filter((l) => !/^ (create|delete) mode/.test(l))] : []);
    return list.flatMap((c, i) => (has("--oneline") ? [`${short(c.id)}${describe(git, c)} ${c.message.split("\n")[0]}`, ...extra(c).slice(1)] : [...(i ? [""] : []), ...heading(git, c), ...extra(c)]));
  },
  show(git, args) {
    const { rest } = options(git.ctx, "show", args, []);
    const c = revision(git, rest[0] ?? "HEAD");
    return [...heading(git, c), "", ...patches(own(git.repo.commits, c.parents[0] ?? "")?.files ?? {}, c.files)];
  },
  diff(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "diff", args, ["--staged", "--cached"]);
    const revs = rest.flatMap((r) => r.split("..")).filter((r) => r && !Object.hasOwn(work(git), r) && (/^HEAD|[~^]/.test(r) || own(repo.branches, r) || own(repo.tracking, r) || Object.keys(repo.commits).some((id) => r.length > 3 && id.startsWith(r))));
    const names = rest.filter((r) => !r.includes("..") && !revs.includes(r));
    const now = Object.fromEntries(Object.entries(work(git)).filter(([p]) => own(repo.index, p) !== undefined || own(headFiles(repo), p) !== undefined));
    const [a, b] = revs.length > 1 ? revs.map((r) => revision(git, r).files) : revs.length ? [revision(git, revs[0]!).files, has("--staged", "--cached") ? repo.index : now] : has("--staged", "--cached") ? [headFiles(repo), repo.index] : [repo.index, now];
    const only = names.length ? select(git, names, [...Object.keys(a!), ...Object.keys(b!)], (n) => `fatal: ambiguous argument '${n}': unknown revision or path not in the working tree.`, ctx.t.gitPath) : null;
    return patches(a!, b!, (p) => !only || only.includes(p));
  },
  restore(git, args) {
    const { ctx, repo } = git;
    const { on, rest, has } = options(ctx, "restore", args, ["--staged", "-S", "--worktree", "-W"], ["--source", "-s"]);
    if (!rest.length) ctx.fail("fatal: you must specify path(s) to restore", fill(ctx.t.needName, "git restore", "menu.txt"));
    const staged = has("--staged", "-S");
    const source = on.get("--source") ?? on.get("-s");
    const from = source ? revision(git, source).files : staged ? headFiles(repo) : repo.index;
    for (const p of select(git, rest, [...new Set([...Object.keys(from), ...Object.keys(repo.index)])], pathspec, ctx.t.gitRestore)) {
      if (staged && own(from, p) === undefined) delete repo.index[p];
      else if (staged) repo.index[p] = from[p]!;
      if (!staged || has("--worktree", "-W")) put(git, p, own(from, p));
    }
    return [];
  },
  rm(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "rm", args, ["--cached", "-r"]);
    if (!rest.length) ctx.fail("usage: git rm [--cached] <file>...", fill(ctx.t.needName, "git rm", "menu.txt"));
    const paths = select(git, rest, Object.keys(repo.index), (n) => `fatal: pathspec '${n}' did not match any files`, ctx.t.gitRestore);
    for (const p of paths) {
      delete repo.index[p];
      if (!has("--cached")) put(git, p, undefined);
    }
    return paths.map((p) => `rm '${p}'`);
  },
  branch(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "branch", args, ["-d", "-D", "-m", "-M", "-a", "-r", "-v", "--show-current"]);
    if (has("--show-current")) return [repo.head];
    if (has("-m", "-M")) {
      const [from, to] = rest.length > 1 ? rest : [repo.head, rest[0]];
      if (!to) return ctx.fail("fatal: branch name required", fill(ctx.t.needName, "git branch -m", "main"));
      if (own(repo.branches, from!) === undefined && from !== repo.head) ctx.fail(`fatal: no branch named '${from}'`, fill(ctx.t.gitNoBranch, from!, Object.keys(repo.branches).join(", ")));
      const id = own(repo.branches, from!);
      delete repo.branches[from!];
      if (id) repo.branches[to] = id;
      if (repo.head === from) repo.head = to;
      return [];
    }
    if (has("-d", "-D"))
      return rest.map((name) => {
        const id = own(repo.branches, name);
        if (!id) return ctx.fail(`error: branch '${name}' not found`, fill(ctx.t.gitNoBranch, name, Object.keys(repo.branches).map((b) => `\`${b}\``).join(", ")));
        if (name === repo.head) ctx.fail(`error: cannot delete branch '${name}' used by worktree at '${git.top}'`, fill(ctx.t.gitDeleteHere, name));
        // Like Git: a pushed branch counts as merged into its upstream, even when HEAD lacks it.
        const upstream = own(repo.upstream, name);
        const pushed = upstream && own(repo.tracking, upstream);
        const merged = contains(repo.commits, headId(repo), id);
        if (has("-d") && !(pushed ? contains(repo.commits, pushed, id) : merged)) ctx.fail(`error: the branch '${name}' is not fully merged`, fill(ctx.t.gitUnmerged, name));
        delete repo.branches[name];
        delete repo.upstream[name];
        return `${has("-d") && !merged ? `warning: deleting branch '${name}' that has been merged to\n         'refs/remotes/${upstream}', but not yet merged to HEAD\n` : ""}Deleted branch ${name} (was ${short(id)}).`;
      }).flatMap((l) => l.split("\n"));
    if (rest.length) {
      const id = rest[1] ? revision(git, rest[1]).id : headId(repo);
      if (own(repo.branches, rest[0]!)) ctx.fail(`fatal: a branch named '${rest[0]}' already exists`, fill(ctx.t.gitBranchExists, rest[0]!));
      if (!id) return ctx.fail(`fatal: not a valid object name: '${repo.head}'`, ctx.t.gitNoCommits);
      repo.branches[rest[0]!] = id;
      return [];
    }
    const local = Object.keys(repo.branches).sort();
    const detail = (b: string, id: string) => (has("-v") ? `${b.padEnd(Math.max(...local.map((x) => x.length)))} ${short(id)} ${repo.commits[id]!.message.split("\n")[0]}` : b);
    return [
      ...(detached(repo) ? [`* (HEAD detached at ${short(repo.head)})`] : []),
      ...(has("-r") ? [] : local.map((b) => `${b === repo.head ? "*" : " "} ${detail(b, repo.branches[b]!)}`)),
      ...(has("-a", "-r") ? Object.keys(repo.tracking).sort().map((b) => `  ${has("-a") ? "remotes/" : ""}${b}`) : []),
    ];
  },
  switch(git, args) {
    const { rest, has } = options(git.ctx, "switch", args, ["-c", "--create"]);
    if (!rest.length) git.ctx.fail("fatal: missing branch or commit argument", fill(git.ctx.t.needName, "git switch", "main"));
    return switchTo(git, rest[0]!, has("-c", "--create"), rest[1]);
  },
  checkout(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "checkout", args, ["-b"]);
    if (!rest.length) ctx.fail("fatal: missing branch or commit argument", fill(ctx.t.needName, "git checkout", "main"));
    const [name] = rest;
    if (has("-b") || own(repo.branches, name!) || own(repo.tracking, "origin/" + name)) return switchTo(git, name!, has("-b"), rest[1]);
    if (!args.includes("--") && /^([0-9a-f]{4,40}|HEAD.*)$/.test(name!)) {
      const c = revision(git, name!);
      checkout(git, c.files, "checkout");
      repo.head = c.id;
      repo.reflog.unshift({ id: c.id, text: `checkout: moving to ${name}` });
      return [`Note: switching to '${name}'.`, "", "You are in 'detached HEAD' state.", "", `HEAD is now at ${short(c.id)} ${c.message.split("\n")[0]}`];
    }
    return sub.restore!(git, rest);
  },
  merge(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "merge", args, ["--abort", "--no-edit"]);
    if (has("--abort")) {
      if (!repo.merging) ctx.fail("fatal: There is no merge to abort (MERGE_HEAD missing).", ctx.t.gitNoMerge);
      const head = headFiles(repo);
      const theirs = repo.commits[repo.merging!.id]!.files;
      for (const p of new Set([...Object.keys(head), ...Object.keys(theirs)])) put(git, p, own(head, p));
      repo.index = { ...head };
      delete repo.merging;
      return [];
    }
    if (repo.merging) ctx.fail("error: Merging is not possible because you have unmerged files.", ctx.t.gitMerging);
    if (!rest.length) ctx.fail("fatal: No remote for the current branch.", fill(ctx.t.needName, "git merge", "menu"));
    if (!own(repo.branches, rest[0]!) && !own(repo.tracking, rest[0]!)) ctx.fail(`merge: ${rest[0]} - not something we can merge`, fill(ctx.t.gitNoBranch, rest[0]!, Object.keys(repo.branches).map((b) => `\`${b}\``).join(", ")));
    const into = repo.head === "main" || repo.head === "master" ? "" : ` into ${repo.head}`;
    return mergeCommit(git, rest[0]!, revision(git, rest[0]!), `Merge ${own(repo.branches, rest[0]!) ? "" : "remote-tracking "}branch '${rest[0]}'${into}`);
  },
  reset(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "reset", args, ["--soft", "--mixed", "--hard"]);
    if (rest[0] && !has("--soft", "--mixed", "--hard") && (Object.hasOwn(work(git), rest[0]) || own(repo.index, rest[0]) !== undefined)) return sub.restore!(git, ["--staged", ...rest]);
    const c = revision(git, rest[0] ?? "HEAD");
    const old = { ...headFiles(repo), ...repo.index };
    moveHead(repo, c.id, `reset: moving to ${rest[0] ?? "HEAD"}`);
    delete repo.merging;
    if (has("--soft")) return [];
    repo.index = { ...c.files };
    if (has("--hard")) {
      for (const p of new Set([...Object.keys(old), ...Object.keys(c.files)])) put(git, p, own(c.files, p));
      return [`HEAD is now at ${short(c.id)} ${c.message.split("\n")[0]}`];
    }
    const left = state(git).changed;
    return left.length ? ["Unstaged changes after reset:", ...left.map(({ p, k }) => `${k}\t${p}`)] : [];
  },
  revert(git, args) {
    const { ctx, repo } = git;
    const { rest } = options(ctx, "revert", args, ["--no-edit"]);
    if (!rest.length) ctx.fail("usage: git revert <commit>", fill(ctx.t.needName, "git revert", "HEAD"));
    const c = revision(git, rest[0]!);
    const title = c.message.split("\n")[0];
    const before = headFiles(repo);
    const { lines, conflicts } = combine(git, c.files, own(repo.commits, c.parents[0] ?? "")?.files ?? {}, `parent of ${short(c.id)} (${title})`);
    if (conflicts.length) {
      git.repo.index = { ...before };
      for (const p of changed(before, work(git))) if (own(before, p) !== undefined) put(git, p, before[p]);
      ctx.fail(`error: could not revert ${short(c.id)}... ${title}`, fill(ctx.t.gitRevertClash, conflicts[0]!), lines);
    }
    const made = commit(git, `Revert "${title}"\n\nThis reverts commit ${c.id}.`, [headId(repo)!], "revert");
    return [...lines, `[${repo.head} ${short(made.id)}] Revert "${title}"`, ` Date: ${when(made)}`, ...summary(before, made.files, false)];
  },
  reflog({ repo }) {
    return repo.reflog.map(({ id, text }, i) => `${short(id)}${describe({ repo } as Git, repo.commits[id]!)} HEAD@{${i}}: ${text}`);
  },
  tag(git, args) {
    const { rest } = options(git.ctx, "tag", args, []);
    if (!rest.length) return Object.keys(git.repo.tags).sort();
    git.repo.tags[rest[0]!] = revision(git, rest[1] ?? "HEAD").id;
    return [];
  },
  stash(git, args) {
    const { ctx, repo } = git;
    const [action = "push", ...more] = args;
    const { on, rest } = options(ctx, "stash", action.startsWith("-") ? args : more, ["-u"], ["-m"]);
    const base = own(repo.commits, headId(repo) ?? "");
    if (action === "list") return repo.stash.map((s, i) => `stash@{${i}}: ${s.message}`);
    if (action === "push" || action.startsWith("-")) {
      if (!base) return ctx.fail("You do not have the initial commit yet", ctx.t.gitNoCommits);
      const now = work(git);
      const files = Object.fromEntries(Object.entries(now).filter(([p]) => own(repo.index, p) !== undefined || on.has("-u")));
      if (!changed(base.files, files).length) return ["No local changes to save"];
      const text = `${on.has("-m") ? `On ${repo.head}: ${on.get("-m")}` : `WIP on ${repo.head}: ${short(base.id)} ${base.message.split("\n")[0]}`}`;
      repo.stash.unshift({ message: text, files, base: base.id });
      for (const p of changed(base.files, files)) put(git, p, own(base.files, p));
      repo.index = { ...base.files };
      return [`Saved working directory and index state ${text}`];
    }
    if (!["pop", "apply", "drop"].includes(action)) ctx.fail(`fatal: subcommand wasn't specified; 'push' can't be assumed due to unexpected token '${action}'`, ctx.t.gitStash);
    const at = Number(/\{(\d+)\}/.exec(rest[0] ?? "")?.[1] ?? rest[0] ?? 0);
    const saved = repo.stash[at];
    if (!saved) return ctx.fail("No stash entries found.", ctx.t.gitStashEmpty);
    const gone = `Dropped ${rest.length ? "" : "refs/"}stash@{${at}} (${hash(saved.message + at)})`;
    if (action !== "drop") {
      const from = repo.commits[saved.base]!.files;
      const paths = changed(from, saved.files);
      const now = work(git);
      const dirty = paths.filter((p) => own(now, p) !== own(headFiles(repo), p));
      if (dirty.length) ctx.fail(`error: Your local changes to the following files would be overwritten by merge:\n\t${dirty[0]}\nPlease commit your changes or stash them before you merge.\nAborting`, fill(ctx.t.gitDirty, dirty[0]!));
      const index = { ...repo.index };
      const { lines, conflicts } = combine(git, from, saved.files, "Stashed changes");
      const added = paths.filter((p) => own(from, p) === undefined);
      repo.index = { ...index, ...Object.fromEntries(added.map((p) => [p, saved.files[p]!])) };
      if (conflicts.length) {
        save(git);
        ctx.fail("The stash entry is kept in case you need it again.", fill(ctx.t.gitConflict, conflicts[0]!), lines);
      }
    }
    if (action !== "apply") repo.stash.splice(at, 1);
    return [...(action === "drop" ? [] : status(git, false)), ...(action === "apply" ? [] : [gone])];
  },
  remote(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "remote", args, ["-v"]);
    const [action, name, url] = rest;
    if (!action) return Object.entries(repo.remotes).flatMap(([n, u]) => (has("-v") ? [`${n}\t${u} (fetch)`, `${n}\t${u} (push)`] : [n]));
    if (!["add", "remove", "rm", "set-url"].includes(action)) ctx.fail(`error: unknown subcommand: \`${action}'`, ctx.t.gitRemote);
    if (!name || (!url && (action === "add" || action === "set-url"))) return ctx.fail(`usage: git remote ${action} <name>${action.startsWith("r") ? "" : " <url>"}`, ctx.t.gitRemote);
    if (action === "add") {
      if (own(repo.remotes, name)) ctx.fail(`error: remote ${name} already exists.`, fill(ctx.t.gitRemoteExists, name));
      repo.remotes[name] = url!;
      return [];
    }
    if (!own(repo.remotes, name)) ctx.fail(`error: No such remote '${name}'`, fill(ctx.t.gitNoRemote, name));
    if (action === "set-url") repo.remotes[name] = url!;
    else {
      delete repo.remotes[name];
      for (const k of Object.keys(repo.tracking)) if (k.startsWith(name + "/")) delete repo.tracking[k];
      for (const [b, u] of Object.entries(repo.upstream)) if (u.startsWith(name + "/")) delete repo.upstream[b];
    }
    return [];
  },
  fetch: (git, args) => fetch(git, options(git.ctx, "fetch", args, []).rest[0] ?? "origin"),
  pull(git, args) {
    const { ctx, repo } = git;
    const { rest } = options(ctx, "pull", args, ["--no-rebase", "--no-edit", "--ff-only"]);
    const name = rest.length ? `${rest[0]}/${rest[1] ?? repo.head}` : own(repo.upstream, repo.head);
    if (!name) return ctx.fail("There is no tracking information for the current branch.\nPlease specify which branch you want to merge with.", fill(ctx.t.gitNoUpstream, repo.head));
    const lines = fetch(git, name.split("/")[0]!);
    const id = own(repo.tracking, name);
    if (!id) return ctx.fail(`fatal: couldn't find remote ref ${name.split("/").slice(1).join("/")}`, fill(ctx.t.gitNoBranch, name, Object.keys(repo.tracking).join(", ") || "-"));
    return [...lines, ...mergeCommit(git, name, repo.commits[id]!, `Merge branch '${name.split("/").slice(1).join("/")}' of ${own(repo.remotes, name.split("/")[0]!)!.replace(/\.git$/, "")}`)];
  },
  push(git, args) {
    const { ctx, repo } = git;
    const { rest, has } = options(ctx, "push", args, ["-u", "--set-upstream", "-f", "--force", "--force-with-lease", "-d", "--delete", "-q"]);
    const branch = rest[1] ?? repo.head;
    const up = own(repo.upstream, repo.head);
    if (!rest.length && !up) ctx.fail(Object.keys(repo.remotes).length ? `fatal: The current branch ${repo.head} has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin ${repo.head}\n` : "fatal: No configured push destination.", Object.keys(repo.remotes).length ? fill(ctx.t.gitNoUpstream, repo.head) : ctx.t.gitRemote);
    const name = rest[0] ?? up!.split("/")[0]!;
    const { url, remote } = reach(git, name);
    const key = `${name}/${branch}`;
    const to = `To ${url}`;
    const store = () => ((ctx.shell.root["remotes"] as Tree)[remotePath(url).slice(REMOTES.length + 1)] = JSON.stringify(remote));
    if (has("-d", "--delete")) {
      if (!own(remote.branches, branch)) ctx.fail(`error: unable to delete '${branch}': remote ref does not exist`, fill(ctx.t.gitNoBranch, branch, Object.keys(remote.branches).join(", ")));
      delete remote.branches[branch];
      delete repo.tracking[key];
      store();
      return [to, ` - [deleted]         ${branch}`];
    }
    const id = own(repo.branches, branch);
    if (!id) return ctx.fail(`error: src refspec ${branch} does not match any\nerror: failed to push some refs to '${url}'`, headId(repo) ? fill(ctx.t.gitNoBranch, branch, Object.keys(repo.branches).map((b) => `\`${b}\``).join(", ")) : ctx.t.gitNoCommits);
    const old = own(remote.branches, branch);
    const force = has("-f", "--force", "--force-with-lease");
    if (old && old !== id && !force && !contains(repo.commits, id, old)) ctx.fail(`${to}\n ! [rejected]        ${branch} -> ${branch} (${own(repo.commits, old) ? "non-fast-forward" : "fetch first"})\nerror: failed to push some refs to '${url}'`, ctx.t.gitRejected);
    for (const c of history(repo.commits, [id])) remote.commits[c.id] = c;
    remote.branches[branch] = id;
    repo.tracking[key] = id;
    store();
    const track = has("-u", "--set-upstream");
    if (track) repo.upstream[branch] = key;
    if (has("-q")) return [];
    return [
      ...(old === id ? ["Everything up-to-date"] : [to, old ? `${force && !contains(repo.commits, id, old) ? " + " : "   "}${short(old)}..${short(id)}  ${branch} -> ${branch}` : ` * [new branch]      ${branch} -> ${branch}`]),
      ...(track ? [`branch '${branch}' set up to track '${key}'.`] : []),
    ];
  },
};

export const GIT = ["init", "clone", "config", ...Object.keys(sub)];

export function git(ctx: Context, args: string[]): string[] {
  const [name, ...rest] = args;
  if (name === "--version" || name === "version") return ["git version 2.50.1"];
  if (!name || name === "help" || name === "--help") return ctx.t.gitHelp.split("\n");
  if (name === "init") return init(ctx, rest);
  if (name === "clone") return clone(ctx, rest);
  if (name === "config") return setting(ctx, rest);
  const act = own(sub, name);
  if (!act) return ctx.fail(`git: '${name}' is not a git command. See 'git --help'.`, fill(ctx.t.gitUnknown, name, GIT.join(", ")));
  const top = findTop(ctx.shell);
  if (top === null) return ctx.fail("fatal: not a git repository (or any of the parent directories): .git", ctx.t.gitNoRepo);
  const self: Git = { ctx, top, repo: load(ctx.shell, top) };
  const out = act(self, rest);
  save(self);
  return out;
}

export type GitCheck = { git: string; on?: string; commits?: number; last?: string; staged?: string; clean?: true; branch?: string; gone?: string; pushed?: true; ignored?: string };

/** `git` is the repository's folder from HOME; every other key must hold as well. */
export function gitPasses(c: GitCheck, shell: Shell) {
  const top = resolve(shell, `${HOME}/${c.git}`);
  if (typeof lookup(shell, top + "/.git/repo") !== "string") return false;
  const repo = load(shell, top);
  const self = { ctx: { shell } as Context, top, repo };
  const s = state(self);
  const tip = own(repo.commits, headId(repo) ?? "");
  const v = versus(repo);
  return (
    (c.on === undefined || repo.head === c.on) &&
    (c.commits === undefined || history(repo.commits, [headId(repo)]).length >= c.commits) &&
    (c.last === undefined || !!tip?.message.toLowerCase().includes(c.last.toLowerCase())) &&
    (c.staged === undefined || s.staged.some(({ p }) => p === c.staged)) &&
    (!c.clean || !(s.staged.length + s.changed.length + s.loose.length + s.clash.length || repo.merging)) &&
    (c.branch === undefined || own(repo.branches, c.branch) !== undefined) &&
    (c.gone === undefined || own(repo.branches, c.gone) === undefined) &&
    (!c.pushed || (v !== null && !v.ahead && !v.behind)) &&
    (c.ignored === undefined || (ignored(self)(c.ignored) && own(repo.index, c.ignored) === undefined))
  );
}
