import { fill } from "../i18n/locale";
import type { Context } from "./shell";
import { findHost, HOSTS, RECORDS, serve, STATUS, type Request } from "./web";

type Tool = (ctx: Context, args: string[]) => string[];

/** Splits `-n 5`, `-n5` and `-in` style options; `valued` lists the flags that take a value. */
function flags(ctx: Context, args: string[], plain: string, valued = "") {
  const on = new Map<string, string>();
  const rest: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (!/^-./.test(arg)) {
      rest.push(arg);
      continue;
    }
    for (let k = 1; k < arg.length; k++) {
      const flag = arg[k]!;
      if (valued.includes(flag)) {
        const value = arg.slice(k + 1) || args[++i];
        if (value === undefined) ctx.fail(`${ctx.name}: option requires an argument -- ${flag}`, fill(ctx.t.needValue, "-" + flag));
        on.set(flag, value!);
        break;
      }
      if (!plain.includes(flag)) ctx.fail(`${ctx.name}: illegal option -- ${flag}`, fill(ctx.t.option, flag, ctx.name, [...plain, ...valued].map((x) => `\`-${x}\``).join(", ")));
      on.set(flag, "");
    }
  }
  return { on, rest };
}

/** Text from the named files, or from the command before the pipe. */
function input(ctx: Context, paths: string[], example: string) {
  if (!paths.length && ctx.stdin === undefined) ctx.fail(`usage: ${ctx.name} ... file`, fill(ctx.t.needInput, ctx.name, example));
  return paths.length ? paths.map(ctx.read).join("") : ctx.stdin!;
}
const rows = (text: string) => (text ? text.replace(/\n$/, "").split("\n") : []);

function diff(a: string[], b: string[]) {
  const lcs = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) lcs[i]![j] = a[i] === b[j] ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!);
  const out: string[] = [];
  const range = (from: number, to: number) => (to - from > 1 ? `${from + 1},${to}` : String(to === from ? from : from + 1));
  for (let i = 0, j = 0; i < a.length || j < b.length; ) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    const [x, y] = [i, j];
    while ((i < a.length || j < b.length) && !(i < a.length && j < b.length && a[i] === b[j]))
      if (j >= b.length || (i < a.length && lcs[i + 1]![j]! >= lcs[i]![j + 1]!)) i++;
      else j++;
    out.push(`${range(x, i)}${i > x && j > y ? "c" : i > x ? "d" : "a"}${range(y, j)}`, ...a.slice(x, i).map((l) => "< " + l), ...(i > x && j > y ? ["---"] : []), ...b.slice(y, j).map((l) => "> " + l));
  }
  return out;
}

const FLAGS = { "-i": "include", "--include": "include", "-I": "head", "--head": "head", "-v": "verbose", "--verbose": "verbose", "-s": "silent", "--silent": "silent", "-L": "follow", "--location": "follow", "-G": "get", "--get": "get", "-k": "insecure", "--insecure": "insecure" } as const;
const VALUES = { "-X": "method", "--request": "method", "-H": "header", "--header": "header", "-d": "data", "--data": "data", "--data-raw": "data", "--data-urlencode": "encoded", "-b": "cookie", "--cookie": "cookie", "-c": "jar", "--cookie-jar": "jar", "-o": "output", "--output": "output", "-w": "write", "--write-out": "write", "-F": "form", "--form": "form", "-A": "agent", "--user-agent": "agent", "-u": "user" } as const;

/** Like curl, `[1-3]` and `{a,b}` in an address mean one request each. */
function expand(url: string): string[] {
  const range = /\[(\d+)-(\d+)\]/.exec(url);
  const list = /\{([^{}]+)\}/.exec(url);
  const [found, values] = range
    ? [range[0], Array.from({ length: Math.min(50, Math.max(0, Number(range[2]) - Number(range[1]) + 1)) }, (_, i) => String(Number(range[1]) + i))]
    : list
      ? [list[0], list[1]!.split(",")]
      : ["", []];
  return found ? values.flatMap((v) => expand(url.replace(found, v))) : [url];
}

function curl(ctx: Context, args: string[]) {
  const { t } = ctx;
  const on = new Set<string>();
  const one: Record<string, string> = {};
  const headers: [string, string][] = [];
  const data: string[] = [];
  let file: Request["file"];
  let address: string | undefined;
  const queue = [...args];
  while (queue.length) {
    const arg = queue.shift()!;
    if (!/^-./.test(arg)) {
      address = arg;
      continue;
    }
    if (!arg.startsWith("--") && arg.length > 2) {
      // `-si` is `-s -i`, and `-XPOST` is `-X POST`.
      const first = arg.slice(0, 2);
      queue.unshift(first, Object.hasOwn(VALUES, first) ? arg.slice(2) : "-" + arg.slice(2));
      continue;
    }
    if (Object.hasOwn(FLAGS, arg)) {
      on.add(FLAGS[arg as keyof typeof FLAGS]);
      continue;
    }
    if (!Object.hasOwn(VALUES, arg)) ctx.fail(`curl: option ${arg}: is unknown`, fill(t.curlOption, arg));
    const value = queue.shift();
    if (value === undefined) ctx.fail(`curl: option ${arg}: requires parameter`, fill(t.needValue, arg));
    const kind = VALUES[arg as keyof typeof VALUES];
    if (kind === "header") for (const h of value!.startsWith("@") ? rows(ctx.read(value!.slice(1))) : [value!]) headers.push([h.split(":")[0]!.trim(), h.slice(h.indexOf(":") + 1).trim()]);
    else if (kind === "data") data.push(value!.startsWith("@") ? ctx.read(value!.slice(1)).replace(/\n/g, "") : value!);
    else if (kind === "encoded") {
      const eq = value!.indexOf("=");
      data.push(value!.slice(0, eq + 1) + encodeURIComponent(value!.slice(eq + 1)));
    } else if (kind === "form") {
      const path = /=@(.+)$/.exec(value!)?.[1];
      if (path) file = { name: path.slice(path.lastIndexOf("/") + 1), content: ctx.read(path) };
    } else one[kind] = value!;
  }
  if (!address) ctx.fail("curl: (2) no URL specified", t.curlUrl);
  const out: string[] = [];
  for (const url of expand(address!)) {
    let next: string | undefined = url;
    for (let hop = 0; next && hop < 5; hop++) next = send(next, hop);
  }
  return out;

  function send(raw: string, hop: number): string | undefined {
    if (/\s/.test(raw)) ctx.fail("curl: (3) URL rejected: Malformed input to a URL function", t.curlSpace);
    const [, scheme = "http", name = "", port, rest = "/"] = /^(?:(https?):\/\/)?([^/:?#]+)(?::(\d+))?([/?][^#]*)?/i.exec(raw) ?? [];
    const host = findHost(name);
    if (!host) ctx.fail(`curl: (6) Could not resolve host: ${name}`, fill(t.noHost, name, Object.keys(HOSTS).join("`, `")));
    const number = Number(port ?? (scheme === "https" ? 443 : 80));
    if (!host!.ports[number]) ctx.fail(`curl: (7) Failed to connect to ${name} port ${number}: Connection refused`, fill(t.noPort, number, host!.name, Object.keys(host!.ports).join(", ")));
    const tls = scheme === "https";
    const expired = tls && host!.name === "kedaluwarsa.lab";
    const [path = "/", search = ""] = (rest.startsWith("?") ? "/" + rest : rest).split(/\?([\s\S]*)/);
    const body = on.has("get") ? "" : data.join("&");
    const query = [search, on.has("get") ? data.join("&") : ""].filter(Boolean).join("&");
    const posts = !on.has("get") && (data.length > 0 || !!file);
    const method = hop ? "GET" : (one.method?.toUpperCase() ?? (on.has("head") ? "HEAD" : posts ? "POST" : "GET"));
    let cookie = one.cookie ?? "";
    const saved = one.jar && ctx.exists(one.jar) ? rows(ctx.read(one.jar)) : [];
    const jar = cookie.includes("=") ? [] : cookie ? rows(ctx.read(cookie)) : [];
    if (!cookie.includes("=")) cookie = jar.map((l) => l.split("\t")).filter((c) => c[0] === host!.name).map((c) => `${c[5]}=${c[6]}`).join("; ");
    const sent: [string, string][] = [["Host", name], ["User-Agent", one.agent ?? "curl/8.7.1"], ["Accept", "*/*"], ...(cookie ? [["Cookie", cookie] as [string, string]] : [])];
    if (posts) sent.push(["Content-Type", file ? "multipart/form-data" : "application/x-www-form-urlencoded"]);
    for (const [k, v] of headers) {
      const same = sent.findIndex(([x]) => x.toLowerCase() === k.toLowerCase());
      if (same < 0) sent.push([k, v]);
      else sent[same] = [k, v];
    }
    const talk: string[] = [`* Host ${name}:${number} was resolved.`, `*   Trying ${host!.ip}:${number}...`, `* Connected to ${name} (${host!.ip}) port ${number}`];
    if (tls) talk.push("* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384", "* Server certificate:", `*  subject: CN=${host!.name}`, `*  expire date: ${expired ? "Jan  1 00:00:00 2025" : "Dec 31 23:59:59 2030"} GMT`, expired ? "*  SSL certificate verify result: certificate has expired (10)" : "*  SSL certificate verify ok.");
    if (expired && !on.has("insecure")) {
      if (on.has("verbose")) out.push(...talk);
      ctx.fail("curl: (60) SSL certificate problem: certificate has expired", t.curlCert, out);
    }
    const res = serve({ method: method === "HEAD" ? "GET" : method, scheme, host: host!.name, port: number, path, query: new URLSearchParams(query), headers: sent, body, file }, ctx.web);
    const start = `HTTP/1.1 ${res.status} ${STATUS[res.status]}`;
    const got = [...res.headers, ["Content-Length", String(new TextEncoder().encode(res.body).length)] as const, ["Server", host!.ports[number]![1].replace(" ", "/")] as const].map(([k, v]) => `${k}: ${v}`);
    if (one.jar) {
      const fresh = res.headers.filter(([k]) => k === "Set-Cookie").map(([, v]) => v.split("; ")[0]!);
      const kept = saved.filter((l) => !fresh.some((c) => l.split("\t")[0] === host!.name && l.split("\t")[5] === c.split("=")[0]));
      ctx.write(one.jar, [...kept, ...fresh.filter((c) => !c.endsWith("=")).map((c) => [host!.name, "FALSE", "/", "FALSE", "0", c.slice(0, c.indexOf("=")), c.slice(c.indexOf("=") + 1)].join("\t"))].map((l) => l + "\n").join(""));
    }
    if (on.has("verbose")) out.push(...talk, `> ${method} ${path}${query ? "?" + query : ""} HTTP/1.1`, ...sent.map(([k, v]) => `> ${k}: ${v}`), ">", `< ${start}`, ...got.map((l) => "< " + l), "<");
    else if (on.has("include") || on.has("head")) out.push(start, ...got, "");
    const text = method === "HEAD" ? [] : rows(res.body);
    if (one.output === undefined) out.push(...text);
    else if (one.output !== "/dev/null") ctx.write(one.output, res.body + "\n");
    if (one.write !== undefined) out.push(...one.write.replace(/%\{http_code\}/g, String(res.status)).replace(/%\{size_download\}/g, String(res.body.length)).replace(/%\{url\}/g, raw).replace(/\\n$/, "").split("\\n"));
    const to = on.has("follow") && res.status >= 300 && res.status < 400 && res.headers.find(([k]) => k === "Location")?.[1];
    return to ? (to.startsWith("/") ? `${scheme}://${name}${port ? ":" + port : ""}${to}` : to) : undefined;
  }
}

export const TOOLS: Record<string, Tool> = {
  curl,
  grep(ctx, args) {
    const { on, rest } = flags(ctx, args, "incvo");
    const [pattern, ...paths] = rest;
    if (pattern === undefined) ctx.fail("usage: grep pattern file", fill(ctx.t.needInput, "grep", "grep admin log.txt"));
    // shortcut: the pattern is plain text, not a regular expression; add one when a lesson teaches regex.
    const fold = (s: string) => (on.has("i") ? s.toLowerCase() : s);
    const hits = rows(input(ctx, paths, "grep admin log.txt"))
      .map((line, i) => ({ line, i }))
      .filter(({ line }) => fold(line).includes(fold(pattern!)) !== on.has("v"));
    return on.has("c") ? [String(hits.length)] : hits.map(({ line, i }) => (on.has("n") ? `${i + 1}:` : "") + (on.has("o") ? pattern! : line));
  },
  base64(ctx, args) {
    const { on, rest } = flags(ctx, args.map((a) => (a === "--decode" || a === "-D" ? "-d" : a)), "d");
    const text = input(ctx, rest, "echo halo | base64");
    if (!on.has("d")) return [btoa(String.fromCharCode(...new TextEncoder().encode(text)))];
    try {
      const plain = text.trim().replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
      return rows(new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(atob(plain), (c) => c.charCodeAt(0))));
    } catch {
      return ctx.fail("base64: stdin: error decoding base64 input stream", ctx.t.badBase64);
    }
  },
  wc(ctx, args) {
    const { on, rest } = flags(ctx, args, "lwc");
    const text = input(ctx, rest, "wc -l log.txt");
    const counts = { l: text.split("\n").length - 1, w: text.split(/\s+/).filter(Boolean).length, c: new TextEncoder().encode(text).length };
    const keys = (["l", "w", "c"] as const).filter((k) => !on.size || on.has(k));
    return [keys.map((k) => String(counts[k]).padStart(8)).join("") + (rest.length ? " " + rest.join(" ") : "")];
  },
  sort(ctx, args) {
    const { on, rest } = flags(ctx, args, "nru");
    const lines = rows(input(ctx, rest, "sort log.txt")).sort((a, b) => (on.has("n") ? parseFloat(a) - parseFloat(b) : a < b ? -1 : a > b ? 1 : 0));
    if (on.has("r")) lines.reverse();
    return on.has("u") ? [...new Set(lines)] : lines;
  },
  uniq(ctx, args) {
    const { on, rest } = flags(ctx, args, "c");
    const groups: [string, number][] = [];
    for (const line of rows(input(ctx, rest, "sort log.txt | uniq -c"))) {
      const last = groups.at(-1);
      if (last?.[0] === line) last[1]++;
      else groups.push([line, 1]);
    }
    return groups.map(([line, n]) => (on.has("c") ? `${String(n).padStart(4)} ${line}` : line));
  },
  head(ctx, args) {
    const { on, rest } = flags(ctx, args.map((a) => a.replace(/^-(\d+)$/, "-n$1")), "", "n");
    return rows(input(ctx, rest, "head -n 5 log.txt")).slice(0, Number(on.get("n") ?? 10));
  },
  tail(ctx, args) {
    const { on, rest } = flags(ctx, args.map((a) => a.replace(/^-(\d+)$/, "-n$1")), "", "n");
    return rows(input(ctx, rest, "tail -n 5 log.txt")).slice(-Number(on.get("n") ?? 10));
  },
  diff(ctx, args) {
    if (args.length !== 2) ctx.fail("usage: diff file1 file2", fill(ctx.t.needInput, "diff", "diff awal.txt sesudah.txt"));
    return diff(rows(ctx.read(args[0]!)), rows(ctx.read(args[1]!)));
  },
  ping(ctx, args) {
    const { on, rest } = flags(ctx, args, "", "c");
    const host = findHost(rest[0] ?? "");
    if (!host) return ctx.fail(`ping: cannot resolve ${rest[0] ?? ""}: Unknown host`, fill(ctx.t.noHost, rest[0] ?? "", Object.keys(HOSTS).join("`, `")));
    const count = Math.min(10, Math.max(1, Number(on.get("c") ?? 4) || 4));
    const each = Array.from({ length: count }, (_, i) => (host.ping ? `64 bytes from ${host.ip}: icmp_seq=${i} ttl=64 time=${(0.8 + ((i * 3) % 5) / 10).toFixed(1)} ms` : `Request timeout for icmp_seq ${i}`));
    return [`PING ${rest[0]} (${host.ip}): 56 data bytes`, ...each, "", `--- ${rest[0]} ping statistics ---`, `${count} packets transmitted, ${host.ping ? count : 0} packets received, ${host.ping ? "0.0" : "100.0"}% packet loss`];
  },
  dig(ctx, args) {
    const short = args.includes("+short");
    const [name = "", type = "A"] = args.filter((a) => !a.startsWith("+")).sort((a, b) => Number(!a.includes(".") && a !== "localhost") - Number(!b.includes(".") && b !== "localhost"));
    if (!name) ctx.fail("dig: no name given", fill(ctx.t.needInput, "dig", "dig toko.lab"));
    const kind = type.toUpperCase();
    const all = RECORDS[name];
    const cname = all?.CNAME && kind !== "CNAME" ? [["CNAME", all.CNAME] as const] : [];
    const found = all ? [...cname, ...(all[kind] ? [[kind, all[kind]!] as const] : [])] : [];
    if (short) return found.map(([, v]) => v);
    return [`;; ->>HEADER<<- opcode: QUERY, status: ${all ? "NOERROR" : "NXDOMAIN"}`, "", ";; QUESTION SECTION:", `;${name}.\t\tIN\t${kind}`, ...(found.length ? ["", ";; ANSWER SECTION:", ...found.map(([k, v]) => `${k === "CNAME" || !cname.length ? name + "." : all!.CNAME}\t300\tIN\t${k}\t${v}`)] : []), "", ";; SERVER: 10.10.0.1#53"];
  },
  nmap(ctx, args) {
    const { on, rest } = flags(ctx, args.map((a) => (a === "-sV" ? "-V" : a)), "V", "p");
    const host = findHost(rest[0] ?? "");
    if (!host) return ctx.fail(`Failed to resolve "${rest[0] ?? ""}".`, fill(ctx.t.noHost, rest[0] ?? "", Object.keys(HOSTS).join("`, `")));
    const asked = on.get("p")?.split(",").flatMap((p) => {
      const [from, to] = p.split("-").map(Number);
      return to ? Object.keys(host.ports).map(Number).filter((n) => n >= from! && n <= to) : [from!];
    });
    const ports = asked ?? Object.keys(host.ports).map(Number);
    return [`Nmap scan report for ${rest[0]} (${host.ip})`, "Host is up (0.0010s latency).", ...(asked ? [] : [`Not shown: ${1000 - ports.length} closed tcp ports`]), `PORT      STATE  SERVICE${on.has("V") ? "  VERSION" : ""}`, ...ports.map((p) => `${(p + "/tcp").padEnd(9)} ${host.ports[p] ? "open  " : "closed"} ${(host.ports[p]?.[0] ?? "unknown").padEnd(on.has("V") ? 8 : 0)}${on.has("V") ? " " + (host.ports[p]?.[1] ?? "") : ""}`.trimEnd()), "", "Nmap done: 1 IP address (1 host up) scanned"];
  },
  nc(ctx, args) {
    const { rest } = flags(ctx, args, "vz");
    const host = findHost(rest[0] ?? "");
    const port = Number(rest[1]);
    if (!host || !port) return ctx.fail(`nc: ${rest.join(" ")}: cannot connect`, fill(ctx.t.needInput, "nc", "nc -vz toko.lab 443"));
    return [host.ports[port] ? `Connection to ${rest[0]} port ${port} [tcp/${host.ports[port]![0]}] succeeded!` : `nc: connectx to ${rest[0]} port ${port} (tcp) failed: Connection refused`];
  },
  ifconfig: () => ["lo0: flags=8049<UP,LOOPBACK,RUNNING,MULTICAST>", "        inet 127.0.0.1 netmask 0xff000000", "en0: flags=8863<UP,BROADCAST,RUNNING,MULTICAST>", "        ether 02:42:0a:0a:00:14", "        inet 10.10.0.20 netmask 0xffffff00 broadcast 10.10.0.255"],
  arp: () => ["? (10.10.0.1) at 02:42:0a:0a:00:01 on en0 [router]", "? (10.10.0.5) at 02:42:0a:0a:00:05 on en0", "? (10.10.0.6) at 02:42:0a:0a:00:06 on en0"],
};
