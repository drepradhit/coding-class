import { Worker as NodeWorker } from "node:worker_threads";
import { buildSrcdoc } from "@/lib/runners/html";
import { runJs, type WorkerLike } from "@/lib/runners/js";
import { decodeShare, encodeShare } from "@/lib/share";

// Runs the real worker source in a Node worker thread with a Web Worker-shaped shim.
function nodeWorker(source: string): WorkerLike {
  const w = new NodeWorker(
    `const { parentPort } = require("node:worker_threads");
     globalThis.self = globalThis;
     globalThis.postMessage = (m) => parentPort.postMessage(m);
     parentPort.on("message", (data) => globalThis.onmessage && globalThis.onmessage({ data }));
     ${source}`,
    { eval: true },
  );
  const api: WorkerLike = {
    onmessage: null,
    postMessage: (m) => w.postMessage(m),
    terminate: () => void w.terminate(),
  };
  w.on("message", (data) => api.onmessage?.({ data } as MessageEvent));
  return api;
}

describe("runJs", () => {
  test("captures console output in order", async () => {
    const r = await runJs("console.log('halo', 1 + 1); console.warn({ a: [1, 2] });", { createWorker: nodeWorker });
    expect(r.logs).toEqual([
      { level: "log", text: "halo 2" },
      { level: "warn", text: '{ a: [1, 2] }' },
    ]);
    expect(r.timedOut).toBe(false);
  });

  test("reports thrown errors with their type", async () => {
    const r = await runJs("const x = null; x.nama;", { createWorker: nodeWorker });
    expect(r.logs.at(-1)).toMatchObject({ level: "error" });
    expect(r.logs.at(-1)!.text).toMatch(/^TypeError/);
  });

  test("waits for timers, supports await", async () => {
    const r = await runJs("setTimeout(() => console.log('nanti'), 20); await null; console.log('dulu');", { createWorker: nodeWorker });
    expect(r.logs.map((l) => l.text)).toEqual(["dulu", "nanti"]);
  });

  test("stops infinite loops after the timeout", async () => {
    const start = Date.now();
    const r = await runJs("while (true) {}", { createWorker: nodeWorker, timeoutMs: 300 });
    expect(r.timedOut).toBe(true);
    expect(Date.now() - start).toBeLessThan(2000);
    expect(r.logs.at(-1)!.text).toMatch(/dihentikan/);
  });

  test("caps runaway logging", async () => {
    const r = await runJs("for (let i = 0; i < 5000; i++) console.log(i);", { createWorker: nodeWorker });
    expect(r.logs.length).toBeLessThanOrEqual(501);
  });

  test("evaluates test calls in the same scope", async () => {
    const r = await runJs("function jumlah(a) { return a.reduce((x, y) => x + y, 0); }", {
      createWorker: nodeWorker,
      calls: ["jumlah([1,2,3])", "tidakAda()"],
    });
    expect(r.values).toEqual([
      { ok: true, value: 6 },
      { ok: false, error: expect.stringMatching(/ReferenceError/) },
    ]);
  });
});

describe("buildSrcdoc", () => {
  test("wraps fragments and injects css, bridge and js in order", () => {
    const doc = buildSrcdoc({ html: "<h1>Hai</h1>", css: "h1{color:red}", js: "console.log(1)" });
    expect(doc).toMatch(/^<!DOCTYPE html>/);
    expect(doc.indexOf("h1{color:red}")).toBeLessThan(doc.indexOf("<h1>Hai</h1>"));
    expect(doc.indexOf("cc-console")).toBeLessThan(doc.indexOf("console.log(1)"));
    expect(doc.indexOf("<h1>Hai</h1>")).toBeLessThan(doc.indexOf("console.log(1)"));
  });

  test("injects into a full document without nesting a second html tag", () => {
    const doc = buildSrcdoc({ html: "<!DOCTYPE html><html><head><title>x</title></head><body><p>a</p></body></html>", css: "p{}" });
    expect(doc.match(/<html/g)).toHaveLength(1);
    expect(doc.indexOf("p{}")).toBeLessThan(doc.indexOf("</head>"));
  });

  test("user code cannot close the injected script early", () => {
    const doc = buildSrcdoc({ html: "", js: "const s = '</script><b>x</b>';" });
    expect(doc).not.toMatch(/'<\/script><b>/);
  });
});

describe("share", () => {
  test("round-trips files", () => {
    const files = { html: "<p>Halo Siti</p>", css: "p{color:red}", js: "" };
    expect(decodeShare(encodeShare(files))).toEqual(files);
  });

  test("returns null for broken or foreign hashes", () => {
    expect(decodeShare("bukan-kode")).toBeNull();
    expect(decodeShare("")).toBeNull();
    expect(decodeShare(encodeShare({ html: "x" }).slice(0, 5))).toBeNull();
  });
});
