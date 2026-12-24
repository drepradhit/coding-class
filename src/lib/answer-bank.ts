import type { Exercise } from "./exercise";
import { shuffleLines } from "./parsons";
import { checkBlank } from "./fill-blank";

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
  if (e.type !== "fill-blank") return;
  const right = e.answers.map((a) => a[0]!);
  const possible = right.flatMap(
    (a) => families.find((group) => group.includes(a)) ?? [],
  );
  const other = [...new Set(possible)].filter(
    (v) => !e.answers.some((a) => checkBlank(v, a, e.id)),
  );
  if (!other.length) return;
  const chips = [...right, ...other.slice(0, 3)];
  return shuffleLines(e.id + "#bank", chips.length).map((i) => chips[i]!);
}
