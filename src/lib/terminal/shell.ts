import { id, type Messages } from "../i18n/id";
import { fill } from "../i18n/locale";
import { git } from "./git";
import { TOOLS } from "./tools";
import type { WebState } from "./web";

export type Tree = { [name: string]: string | Tree };
/** `web` is what the practice shop remembers: sessions, uploads, comments. */
export type Shell = { root: Tree; cwd: string; prev: string; web?: WebState };
export type Line = { kind: "out" | "error" | "help"; text: string };
export type Result = { shell: Shell; lines: Line[]; ok: boolean; clear: boolean; ran: string[] };
export type TerminalText = Messages["terminal"];

export const HOME = "/home/budi";

// Real tools a learner may try that this lab does not simulate.
const UNSUPPORTED = ["npm", "npx", "node", "python", "python3", "sudo", "nano", "vim", "code", "find", "chmod", "man", "exit"];

/** `error` copies what a real terminal prints; `help` explains it in the learner's language. */
class Fail extends Error {
  constructor(
    message: string,
    readonly help: string,
    readonly shown: string[] = [],
  ) {
    super(message);
  }
}

const isDir = (node: string | Tree | undefined): node is Tree => typeof node === "object";
const base = (path: string) => path.slice(path.lastIndexOf("/") + 1);
const parent = (path: string) => path.slice(0, path.lastIndexOf("/")) || "/";
const inside = (outer: string, path: string) => outer === "/" || path === outer || path.startsWith(outer + "/");
export const pretty = (path: string) => (inside(HOME, path) ? "~" + path.slice(HOME.length) : path);

export function createShell(files: Tree, cwd = HOME): Shell {
  return { root: { home: { budi: structuredClone(files) }, tmp: {} }, cwd, prev: cwd };
}

/** A lab's starting point: its files, plus commands that ran before the learner arrived. */
export function prepare({ files, setup = [] }: { files: Tree; setup?: string[] }): Shell {
  let shell = createShell(files);
  for (const command of setup) {
    const r = run(shell, command);
    if (!r.ok) throw new Error(`setup "${command}": ${r.lines.map((l) => l.text).join(" ")}`);
    shell = r.shell;
  }
  return { ...shell, cwd: HOME, prev: HOME };
}

export function resolve(shell: Shell, path: string) {
  const full = path === "~" || path.startsWith("~/") ? HOME + path.slice(1) : path.startsWith("/") ? path : `${shell.cwd}/${path}`;
  const parts: string[] = [];
  for (const part of full.split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return "/" + parts.join("/");
}

function at(root: Tree, path: string) {
  let node: string | Tree | undefined = root;
  for (const part of path.split("/").filter(Boolean)) node = isDir(node) && Object.hasOwn(node, part) ? node[part] : undefined;
  return node;
}

export const lookup = (shell: Shell, path: string) => at(shell.root, resolve(shell, path));

function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j]! + 1, next[j - 1]! + 1, row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length]!;
}

function nearest(word: string, names: string[]) {
  const [best] = names
    .map((name) => ({ name, d: distance(word, name) }))
    .filter(({ name, d }) => d <= 2 && d < Math.min(word.length, name.length))
    .sort((a, b) => a.d - b.d);
  return best?.name;
}

type Token = { text: string; op?: boolean; wild?: boolean };

function tokenize(input: string, t: TerminalText) {
  const tokens: Token[] = [];
  let word: Token | null = null;
  let quote = "";
  for (let i = 0; i < input.length; i++) {
    const c = input[i]!;
    if (quote) {
      if (c === quote) quote = "";
      else if (quote === '"' && c === "\\" && /["\\$]/.test(input[i + 1] ?? "")) word!.text += input[++i];
      else word!.text += c;
    } else if (c === '"' || c === "'") {
      quote = c;
      word ??= { text: "" };
    } else if (c === "\\" && i + 1 < input.length) {
      word ??= { text: "" };
      word.text += input[++i];
    } else if (/\s/.test(c) || "&|;<>".includes(c)) {
      if (word) tokens.push(word);
      word = null;
      if (/\s/.test(c)) continue;
      const op = input[i + 1] === c ? c + c : c;
      i += op.length - 1;
      if (!["&&", ">", ">>", "|"].includes(op)) throw new Fail(`zsh: parse error near \`${op}'`, fill(op === "&" ? t.ampersand : t.operator, op));
      tokens.push({ text: op, op: true });
    } else if (c === "#" && !word) break;
    else {
      word ??= { text: "" };
      word.text += c;
      if (c === "*") word.wild = true;
    }
  }
  if (quote) throw new Fail("zsh: unmatched " + quote, fill(t.quote, quote));
  if (word) tokens.push(word);
  return tokens;
}

type Command = { name: string; args: string[]; to?: string; append?: boolean; piped?: boolean };

function parse(input: string, t: TerminalText): Command[] {
  const commands: Command[] = [];
  let words: string[] = [];
  let redirect: Pick<Command, "to" | "append"> = {};
  const flush = (op: string) => {
    if (!words.length) throw new Fail(`zsh: parse error near \`${op}'`, fill(t.incomplete, op));
    commands.push({ name: words[0]!, args: words.slice(1), ...redirect });
    words = [];
    redirect = {};
  };
  const tokens = tokenize(input, t);
  for (let i = 0; i < tokens.length; i++) {
    const { text, op, wild } = tokens[i]!;
    if (wild) throw new Fail(`zsh: no matches found: ${text}`, t.wildcard);
    if (!op) words.push(text);
    else if (text === "&&" || text === "|") {
      flush(text);
      commands.at(-1)!.piped = text === "|";
      if (i === tokens.length - 1) flush(text);
    } else {
      const target = tokens[++i];
      if (!target || target.op) throw new Fail("zsh: parse error near `\\n'", fill(t.redirect, text));
      redirect = { to: target.text, append: text === ">>" };
    }
  }
  if (words.length || redirect.to !== undefined) flush(">");
  return commands;
}

export type Context = {
  shell: Shell;
  t: TerminalText;
  name: string;
  report: (f: Fail) => void;
  /** Text from the command before a pipe. */
  stdin?: string;
  /** Set by `echo -n`: the text does not end with a new line. */
  bare?: boolean;
  web: WebState;
  read: (path: string) => string;
  write: (path: string, content: string) => void;
  exists: (path: string) => boolean;
  /** `shown` is what the command printed before it failed. */
  fail: (message: string, help: string, shown?: string[]) => never;
};

function missing({ shell, t }: Context, path: string) {
  let known = resolve(shell, path);
  while (at(shell.root, known) === undefined) known = parent(known);
  const name = resolve(shell, path).slice(known === "/" ? 1 : known.length + 1).split("/")[0]!;
  const folder = at(shell.root, known);
  if (!isDir(folder)) return fill(t.notFolder, base(known));
  const guess = nearest(name, Object.keys(folder));
  return fill(guess ? t.didYouMean : t.missing, name, pretty(known), guess);
}

function options({ name, t }: Context, args: string[], allowed: string) {
  const flags = new Set<string>();
  const rest: string[] = [];
  for (const arg of args) {
    if (!/^-./.test(arg)) {
      rest.push(arg);
      continue;
    }
    for (const flag of arg.slice(1)) {
      if (!allowed.includes(flag))
        throw new Fail(`${name}: illegal option -- ${flag}`, allowed ? fill(t.option, flag, name, [...allowed].map((x) => `\`-${x}\``).join(", ")) : fill(t.noOptions, name));
      flags.add(flag);
    }
  }
  return { flags, rest };
}

/** Like the real tools: a bad name is reported, the remaining names still run. */
function each(ctx: Context, names: string[], example: string, act: (name: string) => void) {
  if (!names.length) throw new Fail(`usage: ${ctx.name} ...`, fill(ctx.t.needName, ctx.name, example));
  for (const name of names)
    try {
      act(name);
    } catch (e) {
      if (!(e instanceof Fail)) throw e;
      ctx.report(e);
    }
}

function folderFor(ctx: Context, path: string, help?: string) {
  const { shell, name } = ctx;
  const full = resolve(shell, path);
  const folder = at(shell.root, parent(full));
  if (!isDir(folder)) throw new Fail(`${name}: ${path}: No such file or directory`, help ?? missing(ctx, parent(full)));
  return { full, folder, key: base(full) };
}

function write(ctx: Context, path: string, content: string, append?: boolean) {
  const { folder, key } = folderFor(ctx, path);
  const old = at(ctx.shell.root, resolve(ctx.shell, path));
  if (isDir(old)) throw new Fail(`zsh: is a directory: ${path}`, fill(ctx.t.isFolder, path));
  folder[key] = append && old ? old + content : content;
}

function guard(ctx: Context, path: string) {
  if (inside(resolve(ctx.shell, path), HOME)) throw new Fail(`${ctx.name}: ${path}: Operation not permitted`, ctx.t.protected);
}

function merge(from: Tree, into: Tree) {
  for (const [key, value] of Object.entries(from)) {
    const old = Object.hasOwn(into, key) ? into[key] : undefined;
    if (isDir(value) && isDir(old)) merge(value, old);
    else into[key] = value;
  }
}

function transfer(ctx: Context, args: string[], recursive: boolean) {
  const { shell, t, name } = ctx;
  if (args.length < 2) throw new Fail(`usage: ${name} source target`, fill(t.needTwo, name));
  const sources = args.slice(0, -1);
  const dest = args.at(-1)!;
  if (sources.length > 1 && !isDir(lookup(shell, dest))) throw new Fail(`${name}: ${dest} is not a directory`, fill(t.manySources, dest));
  each(ctx, sources, "", (source) => {
    const node = lookup(shell, source);
    const from = resolve(shell, source);
    if (node === undefined) throw new Fail(`${name}: ${source}: No such file or directory`, missing(ctx, source));
    if (name === "mv") guard(ctx, source);
    if (name === "cp" && isDir(node) && !recursive) throw new Fail(`cp: ${source} is a directory (not copied).`, fill(t.copyFolder, source, dest));
    const target = isDir(lookup(shell, dest)) ? `${dest.replace(/\/+$/, "")}/${base(from)}` : dest;
    const { full, folder, key } = folderFor(ctx, target);
    if (from === full) throw new Fail(`${name}: ${source} and ${target} are identical`, fill(t.same, source));
    if (isDir(node) && inside(from, full)) throw new Fail(`${name}: cannot move or copy ${source} into itself`, fill(t.intoItself, source));
    const old = at(shell.root, full);
    if (old !== undefined && isDir(old) !== isDir(node)) throw new Fail(`${name}: ${target}: File exists`, fill(t.typeClash, target));
    if (name === "cp") {
      if (isDir(node) && isDir(old)) merge(structuredClone(node), old);
      else folder[key] = structuredClone(node);
      return;
    }
    if (isDir(old) && Object.keys(old).length) throw new Fail(`mv: ${target}: Directory not empty`, fill(t.notEmpty, target));
    folder[key] = node;
    delete (at(shell.root, parent(from)) as Tree)[base(from)];
    if (inside(from, shell.cwd)) shell.cwd = full + shell.cwd.slice(from.length);
  });
}

function list(ctx: Context, args: string[]) {
  const { flags, rest } = options(ctx, args, "al");
  const row = (name: string, node: string | Tree) => (isDir(node) ? `drwxr-xr-x  budi     -  ${name}` : `-rw-r--r--  budi  ${String(node.length).padStart(4)}  ${name}`);
  const out: string[] = [];
  const paths = rest.length ? rest : ["."];
  each(ctx, paths, "", (path) => {
    const node = lookup(ctx.shell, path);
    if (node === undefined) throw new Fail(`ls: ${path}: No such file or directory`, missing(ctx, path));
    if (paths.length > 1 && isDir(node)) out.push(`${path}:`);
    const entries: [string, string | Tree][] = isDir(node) ? Object.entries(node).filter(([name]) => flags.has("a") || !name.startsWith(".")) : [[path, node]];
    if (isDir(node) && flags.has("a")) entries.push([".", node], ["..", node]);
    entries.sort(([a], [b]) => (a < b ? -1 : 1));
    if (flags.has("l")) out.push(...entries.map(([name, n]) => row(name, n)));
    else if (entries.length) out.push(entries.map(([name]) => name).join("  "));
  });
  return out;
}

const COMMANDS: Record<string, (ctx: Context, args: string[]) => string[] | void> = {
  pwd: ({ shell }) => [shell.cwd],
  ls: list,
  cd(ctx, args) {
    const { shell, t } = ctx;
    if (args.length > 1) throw new Fail("cd: too many arguments", t.oneFolder);
    const path = args[0] === "-" ? shell.prev : (args[0] ?? "~");
    const node = lookup(shell, path);
    if (node === undefined) throw new Fail(`cd: no such file or directory: ${path}`, missing(ctx, path));
    if (!isDir(node)) throw new Fail(`cd: not a directory: ${path}`, fill(t.notFolder, path));
    [shell.prev, shell.cwd] = [shell.cwd, resolve(shell, path)];
    return args[0] === "-" ? [pretty(shell.cwd)] : [];
  },
  mkdir(ctx, args) {
    const { flags, rest } = options(ctx, args, "p");
    each(ctx, rest, "css", (path) => {
      const old = lookup(ctx.shell, path);
      if (isDir(old) && flags.has("p")) return;
      if (old !== undefined) throw new Fail(`mkdir: ${path}: File exists`, fill(ctx.t.exists, path));
      if (!flags.has("p")) {
        const { folder, key } = folderFor(ctx, path, fill(ctx.t.needParent, path));
        folder[key] = {};
        return;
      }
      let node = ctx.shell.root;
      for (const part of resolve(ctx.shell, path).split("/").filter(Boolean)) {
        if (!Object.hasOwn(node, part)) node[part] = {};
        const next = node[part];
        if (!isDir(next)) throw new Fail(`mkdir: ${path}: Not a directory`, fill(ctx.t.notFolder, part));
        node = next;
      }
    });
  },
  touch(ctx, args) {
    each(ctx, options(ctx, args, "").rest, "index.html", (path) => {
      if (lookup(ctx.shell, path) !== undefined) return;
      const { folder, key } = folderFor(ctx, path);
      folder[key] = "";
    });
  },
  rm(ctx, args) {
    const { flags, rest } = options(ctx, args, "rf");
    each(ctx, rest, "catatan.txt", (path) => {
      if (/(^|\/)\.\.?\/*$/.test(path)) throw new Fail('rm: "." and ".." may not be removed', ctx.t.removeDots);
      const node = lookup(ctx.shell, path);
      if (node === undefined) {
        if (flags.has("f")) return;
        throw new Fail(`rm: ${path}: No such file or directory`, missing(ctx, path));
      }
      guard(ctx, path);
      if (isDir(node) && !flags.has("r")) throw new Fail(`rm: ${path}: is a directory`, fill(ctx.t.removeFolder, path));
      const { folder, key } = folderFor(ctx, path);
      delete folder[key];
    });
  },
  cat(ctx, args) {
    const out: string[] = [];
    const show = (text: string) => void (text && out.push(...text.replace(/\n$/, "").split("\n")));
    if (!args.length && ctx.stdin !== undefined) show(ctx.stdin);
    else each(ctx, options(ctx, args, "").rest, "index.html", (path) => show(ctx.read(path)));
    return out;
  },
  echo(ctx, args) {
    ctx.bare = args[0] === "-n";
    return [args.slice(ctx.bare ? 1 : 0).join(" ")];
  },
  cp(ctx, args) {
    const { flags, rest } = options(ctx, args, "r");
    transfer(ctx, rest, flags.has("r"));
  },
  mv: (ctx, args) => transfer(ctx, options(ctx, args, "").rest, true),
  clear: () => [],
  help: ({ t }) => t.help.split("\n"),
  ...TOOLS,
  git,
};
const NAMES = Object.keys(COMMANDS);

function unknown(name: string, t: TerminalText) {
  if (UNSUPPORTED.includes(name)) return new Fail(`${name}: not available in this lab`, fill(t.unsupported, name));
  const lower = name.toLowerCase();
  const glued = /^([a-z]+)([^a-z].*)$/.exec(name);
  const guess = nearest(lower, NAMES);
  return new Fail(
    `zsh: command not found: ${name}`,
    NAMES.includes(lower)
      ? fill(t.lowercase, lower)
      : glued && NAMES.includes(glued[1]!)
        ? fill(t.space, `${glued[1]} ${glued[2]}`)
        : guess
          ? fill(t.commandGuess, name, guess)
          : fill(t.command, name),
  );
}

// Phone keyboards and copied lessons change these characters without the learner noticing.
const clean = (input: string) =>
  input
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/—/g, "--")
    .trim()
    .replace(/^[$%]\s+/, "");

export function run(before: Shell, input: string, t: TerminalText = id.terminal): Result {
  const shell = structuredClone(before);
  const result: Result = { shell, lines: [], ok: true, clear: false, ran: [] };
  const report = (f: Fail) => {
    result.ok = false;
    result.lines.push(...f.shown.map((text): Line => ({ kind: "out", text })), { kind: "error", text: f.message }, { kind: "help", text: f.help });
  };
  try {
    let stdin: string | undefined;
    for (const { name, args, to, append, piped } of parse(clean(input), t)) {
      const command = Object.hasOwn(COMMANDS, name) ? COMMANDS[name] : undefined;
      if (!command) throw unknown(name, t);
      const ctx: Context = {
        shell,
        t,
        name,
        report,
        stdin,
        web: (shell.web ??= {}),
        read(path) {
          const node = lookup(shell, path);
          if (node === undefined) throw new Fail(`${name}: ${path}: No such file or directory`, missing(ctx, path));
          if (isDir(node)) throw new Fail(`${name}: ${path}: Is a directory`, fill(t.isFolder, path));
          return node;
        },
        write: (path, content) => write(ctx, path, content),
        exists: (path) => lookup(shell, path) !== undefined,
        fail(message, help, shown) {
          throw new Fail(message, help, shown);
        },
      };
      if (to !== undefined) write(ctx, to, "", true);
      const out = command(ctx, args) ?? [];
      const text = out.join("\n") + (out.length && !ctx.bare ? "\n" : "");
      stdin = piped ? (to === undefined ? text : "") : undefined;
      if (to !== undefined) write(ctx, to, text, append);
      else if (!piped) result.lines.push(...out.map((text): Line => ({ kind: "out", text })));
      const cwd = shell.cwd;
      while (!isDir(at(shell.root, shell.cwd))) shell.cwd = parent(shell.cwd);
      if (cwd !== shell.cwd) result.lines.push({ kind: "help", text: fill(t.movedOut, pretty(shell.cwd)) });
      if (!result.ok) break;
      if (name === "clear") {
        result.clear = true;
        result.lines = [];
      }
      result.ran.push(name, ...(name === "git" && args[0] ? [`git ${args[0]}`] : []));
    }
  } catch (e) {
    if (!(e instanceof Fail)) throw e;
    report(e);
  }
  return result;
}

export function complete(shell: Shell, input: string): { value: string; options: string[] } {
  const word = /(?:\\.|\S)*$/.exec(input)![0];
  const head = input.slice(0, input.length - word.length);
  const first = !head.trim() || /(&&|\|)\s*$/.test(head);
  if (first && !word) return { value: input, options: [] };
  const slash = first ? -1 : word.lastIndexOf("/");
  const folder = word.slice(0, slash + 1);
  const typed = word.slice(slash + 1).replace(/\\(.)/g, "$1");
  const node = lookup(shell, folder.replace(/\\(.)/g, "$1") || ".");
  const onlyFolders = /(^|&&)\s*cd\s+$/.test(head);
  const names = first
    ? NAMES
    : isDir(node)
      ? Object.keys(node).filter((n) => (typed.startsWith(".") || !n.startsWith(".")) && (!onlyFolders || isDir(node[n])))
      : [];
  const matches = names.filter((n) => n.startsWith(typed)).sort();
  if (!matches.length) return { value: input, options: [] };
  let shared = matches[0]!;
  while (!matches.every((n) => n.startsWith(shared))) shared = shared.slice(0, -1);
  const end = matches.length > 1 ? "" : !first && isDir(node) && isDir(node[shared]) ? "/" : " ";
  return { value: head + folder + shared.replace(/[\s"'\\&|;<>#*]/g, "\\$&") + end, options: matches.length > 1 ? matches : [] };
}
