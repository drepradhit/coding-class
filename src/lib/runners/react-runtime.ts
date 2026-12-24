import { readFileSync, realpathSync } from "node:fs";
import { join } from "node:path";

/** React's development build as one browser script, so previews show the same warnings as a new project. */
export function reactRuntime() {
  const modules = join(process.cwd(), "node_modules");
  const dom = realpathSync(join(modules, "react-dom"));
  const files = {
    react: join(modules, "react/cjs/react.development.js"),
    scheduler: join(dom, "../scheduler/cjs/scheduler.development.js"),
    "react-dom": join(dom, "cjs/react-dom.development.js"),
    client: join(dom, "cjs/react-dom-client.development.js"),
  };
  const parts = Object.entries(files).map(([name, file]) => `${JSON.stringify(name)}: function (exports, require, process) {\n${readFileSync(file, "utf8")}\n}`);
  return `(function () {
var files = {${parts.join(",\n")}}, done = {};
function load(name) {
  if (!done[name]) files[name]((done[name] = {}), load, { env: { NODE_ENV: "development" } });
  return done[name];
}
window.React = load("react");
window.ReactDOM = Object.assign({}, load("react-dom"), load("client"));
})();`;
}
