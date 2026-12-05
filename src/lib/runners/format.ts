// Plain-JS source shared by the JS worker and the iframe console bridge (both run outside the bundle).
export const FORMAT_SOURCE = String.raw`
function __ccFormat(v, depth, seen) {
  depth = depth || 0; seen = seen || new WeakSet();
  if (typeof v === "string") return depth ? JSON.stringify(v) : v;
  if (v === null || v === undefined || typeof v === "number" || typeof v === "boolean") return String(v);
  if (typeof v === "bigint") return v + "n";
  if (typeof v === "symbol") return v.toString();
  if (typeof v === "function") return "ƒ " + (v.name || "anonymous") + "()";
  if (v instanceof Error) return v.name + ": " + v.message;
  if (v instanceof Date) return v.toISOString();
  if (seen.has(v)) return "[Circular]";
  if (depth > 4) return Array.isArray(v) ? "[Array]" : "[Object]";
  seen.add(v);
  if (Array.isArray(v)) return "[" + v.map(function (x) { return __ccFormat(x, depth + 1, seen); }).join(", ") + "]";
  if (v instanceof Map) return "Map(" + v.size + ") {" + Array.from(v).map(function (e) { return __ccFormat(e[0], depth + 1, seen) + " => " + __ccFormat(e[1], depth + 1, seen); }).join(", ") + "}";
  if (v instanceof Set) return "Set(" + v.size + ") {" + Array.from(v).map(function (x) { return __ccFormat(x, depth + 1, seen); }).join(", ") + "}";
  if (typeof Element !== "undefined" && v instanceof Element) return "<" + v.tagName.toLowerCase() + ">";
  var keys = Object.keys(v);
  if (!keys.length) return "{}";
  return "{ " + keys.map(function (k) { return k + ": " + __ccFormat(v[k], depth + 1, seen); }).join(", ") + " }";
}
`;
