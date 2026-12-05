import { chromium } from "@playwright/test";
const [out, path = "/dashboard", ...widths] = process.argv.slice(2);
const b = await chromium.launch();
const logs = [];
for (const w of widths.length ? widths.map(Number) : [1440, 1024, 768, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  p.on("console", (m) => ["error", "warning"].includes(m.type()) && logs.push(`${w}: ${m.text()}`));
  p.on("pageerror", (e) => logs.push(`${w}: ${e.message}`));
  await p.goto("http://localhost:3000" + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(900);
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) logs.push(`${w}: horizontal overflow ${overflow}px`);
  await p.screenshot({ path: `${out}/${path.replaceAll("/", "_")}-${w}.png`, fullPage: w !== 1440 });
}
console.log(logs.join("\n") || "no console problems");
await b.close();
