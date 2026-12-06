import { FORMAT_SOURCE } from "./format";
import { MAX_LOGS, type Files } from "./types";

// Runs inside the sandboxed iframe (opaque origin): forwards console + errors to the parent,
// and swaps in memory storage because localStorage throws without allow-same-origin.
const BRIDGE = `${FORMAT_SOURCE}
(function () {
  var sent = 0;
  function send(level, args) {
    if (sent++ > ${MAX_LOGS}) return;
    parent.postMessage({ source: "cc-console", level: level, text: Array.prototype.map.call(args, function (a) { return __ccFormat(a); }).join(" ") }, "*");
  }
  ["log", "info", "warn", "error"].forEach(function (l) {
    var orig = console[l];
    console[l] = function () { send(l, arguments); orig.apply(console, arguments); };
  });
  window.addEventListener("error", function (e) { send("error", [e.error ? e.error.name + ": " + e.error.message : e.message]); });
  window.addEventListener("unhandledrejection", function (e) { send("error", [e.reason]); });
  function memoryStorage() {
    var data = {};
    return { getItem: function (k) { return k in data ? data[k] : null; }, setItem: function (k, v) { data[k] = String(v); },
      removeItem: function (k) { delete data[k]; }, clear: function () { data = {}; }, key: function (i) { return Object.keys(data)[i] || null; },
      get length() { return Object.keys(data).length; } };
  }
  ["localStorage", "sessionStorage"].forEach(function (name) {
    try { window[name].length; } catch (_) { Object.defineProperty(window, name, { value: memoryStorage() }); }
  });
})();`;

const escapeTag = (code: string, tag: string) => code.replace(new RegExp(`</(${tag})`, "gi"), "<\\/$1");

/** Combines HTML, CSS and JS into one srcdoc. CSS + bridge go in <head>, user JS runs after the body. */
/** `bridge: false` leaves out the console relay, for a clean file to download. */
export function buildSrcdoc({ html = "", css = "", js = "" }: Files, { bridge = true } = {}) {
  const head = `<style>${escapeTag(css, "style")}</style>${bridge ? `<script>${BRIDGE}</script>` : ""}`;
  const tail = js.trim() ? `<script>${escapeTag(js, "script")}\n</script>` : "";
  if (/<html[\s>]/i.test(html)) {
    let doc = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, `${head}</head>`) : html.replace(/<html[^>]*>/i, (m) => `${m}<head>${head}</head>`);
    doc = /<\/body>/i.test(doc) ? doc.replace(/<\/body>/i, `${tail}</body>`) : doc + tail;
    return doc;
  }
  return `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${head}</head><body>${html}${tail}</body></html>`;
}
