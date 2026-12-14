import type { Exercise } from "./exercise";
import { shuffleLines } from "./parsons";
import { checkBlank } from "./fill-blank";

// Small edits that turn a right line into a believable wrong one.
const SWAPS: [RegExp, string][] = [
  [/_blank/, "_new"],
  [/\bhref=/, "src="],
  [/\bsrc=/, "href="],
  [/===/, "="],
  [/(?<![=!<>])==(?!=)/, "="],
  [/\.length\b/, ".size"],
  [/\.push\(/, ".add("],
  [/=>/, "->"],
  [/addEventListener\((["'])(\w+)/, "addEventListener($1on$2"],
  [/querySelector\((["'])#/, "getElementById($1#"],
  [/\bdisplay:\s*flex\b/, "display: flexbox"],
  [/\bjustify-content\b/, "align-text"],
  [/\balign-items\b/, "align-text"],
  [/(?<![-\w])color:/, "font-color:"],
  [/\bconsole\.log\(/, "console.print("],
  [/\bprint\(/, "Print("],
  [/<ul>/, "<ol>"],
];

/** Believable wrong versions of a right answer: an attribute left out, a swapped keyword, a number off by one. */
export function nearMisses(answer: string): string[] {
  const out = SWAPS.map(([re, to]) => answer.replace(re, to));
  const attrs = [...answer.matchAll(/\s[\w-]+="[^"]*"/g)];
  if (attrs.length) out.push(answer.replace(attrs.at(-1)![0], ""));
  const num = answer.match(/\d+/);
  if (num) out.push(answer.replace(num[0], String(Number(num[0]) + 1)));
  return [...new Set(out)].filter((x) => x !== answer && x.trim());
}

// Lines that are only brackets or punctuation make useless chips.
const trivial = (l: string) =>
  /^[\s{}()[\];,<>/]*$/.test(l) || /^<\/?\w+>$/.test(l);

/** Solution lines a learner has to add: in the solution, missing from the starter. */
export function missingLines(starter: string, solution: string): string[] {
  const have = new Set(starter.split("\n").map((l) => l.trim()));
  const out = solution
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !have.has(l) && !trivial(l));
  return [...new Set(out)];
}

// A bank exists only when an author supplied alternatives of the same kind.
// Each code row replaces one placeholder, never a partially matching statement.
const inserts: Record<string, string[]> = {
  "javascript-asyncawait-03": [
    "return n * 2;",
    "return n + 2;",
    "console.log(n * 2);",
  ],
  "javascript-promise-03": [
    "return Promise.all(values);",
    "return Promise.race(values);",
    "return values;",
  ],
  "javascript-tipe-03": [
    "return Number(a) + Number(b);",
    "return Number(a + b);",
    "return a + b;",
  ],
  "javascript-number-03": [
    "return Math.ceil(total / people);",
    "return Math.floor(total / people);",
    "return total / people;",
  ],
  "javascript-push-03": [
    "return arr.slice(-n);",
    "return arr.slice(n);",
    "return arr.slice(0,n);",
  ],
  "javascript-ubah-03": [
    "return nums.map(n => n * 2);",
    "return nums.map(n => n + 2);",
    "return nums.filter(n => n * 2);",
  ],
  "javascript-delegate-03": [
    "return arr.find(fn);",
    "return arr.map(fn);",
    "return arr.filter(fn);",
  ],
  "javascript-array-03": [
    "return nums.reduce((total, n) => total + n, 0);",
    "return nums.length;",
    "return nums.join('');",
  ],
  "html-atribut-03": [
    '<a href="https://id.wikipedia.org" target="_blank">Wikipedia</a>',
    '<a href="https://id.wikipedia.org">Wikipedia</a>',
    '<a href="/" target="_blank">Wikipedia</a>',
  ],
  "javascript-halo-03": [
    'return "Halo, JavaScript!";',
    'console.log("Halo, JavaScript!");',
    'return "Halo, JavaScript";',
  ],
  "mulai-ngoding-proyek-02": [
    "return porsi * 400;",
    "return porsi + 400;",
    "return 400;",
  ],
  "js-jumlah-01": [
    "return arr.reduce((total, n) => total + n, 0);",
    "return arr.length;",
    "return arr[0];",
  ],
};
const families = [
  "h1 h2 h3 p",
  "src href alt title id class name",
  "ul ol li dl",
  "getItem setItem removeItem clear",
  "nav main aside footer head",
  "SELECT FROM WHERE ORDER HAVING JOIN ON LIMIT DESC ASC",
  "SUM AVG COUNT MAX MIN",
  "int str float bool",
  "int char double void",
  "c d f s",
  "log warn error info",
  "print Print input len",
  "if else elif while for",
  "let const var",
  "append pop remove insert",
  "add push shift slice",
  "map filter reduce find",
  "GET POST PUT DELETE",
  "px rem em vh",
  "flex grid block inline none",
  "padding margin gap width",
  "div span section article",
  "cd mkdir pwd ls",
  "add commit push pull",
  "true false null undefined",
  "== === = != !==",
  ">= > <= <",
  "+= -= *= /=",
  "+ - * / % //",
  "& * | ^",
  "0 1 2 3 4 5",
  "; : , .",
  "( [ {",
  ") ] }",
  "? : !",
  "return break continue",
  "catch finally throw try",
  "public private protected",
  "import export default",
  "async await yield",
  "useEffect useState useMemo useRef",
  "string number boolean any unknown",
  "interface type class enum",
  "final static const",
  "def function fn fun",
  "SELECT INSERT UPDATE DELETE",
  "GROUP BY|ORDER BY|PARTITION BY",
].map((s) => s.split(s.includes(" BY") ? "|" : " "));
export function answerBank(e: Exercise): string[] | undefined {
  let chips: string[];
  if (e.type === "code-challenge") {
    const set = inserts[e.id];
    if (!set || !e.solution.includes(set[0]!)) return;
    chips = set;
  } else if (e.type === "fill-blank") {
    const right = e.answers.map((a) => a[0]!);
    const possible = right.flatMap(
      (a) => families.find((group) => group.includes(a)) ?? [],
    );
    const other = [...new Set(possible)].filter(
      (v) => !e.answers.some((a) => checkBlank(v, a, e.id)),
    );
    if (!other.length) return;
    chips = [...right, ...other.slice(0, 3)];
  } else return;
  return shuffleLines(e.id + "#bank", chips.length).map((i) => chips[i]!);
}
