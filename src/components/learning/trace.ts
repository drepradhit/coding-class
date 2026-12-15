import type { Walk } from "@/lib/learning";

// These are intermediate states of the authored samples, never evaluated user code.
export function trace(w: Walk, second: boolean, en: boolean) {
  const input = second ? w.variant : w.start,
    output = second ? w.other : w.end,
    op = w.action,
    t = w.track;
  const numbers = input.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  const [x, y] = numbers;
  const q = input.match(/["']([^"']*)["']/)?.[1];
  const word = (id: string, eng: string) => (en ? eng : id);
  const chart = (
    kind: string,
    title: string,
    values: string[],
    focus = -1,
  ) => ({ kind, title, values, focus, input, output, op });
  const flow = (title: string, ...values: string[]) =>
    chart("flow", title, values);
  if (w.preview)
    return chart(
      "web",
      t === "react" ? "Render" : word("Pratinjau", "Preview"),
      w.preview,
    );
  if (t === "sql") return chart("sql", op.split(" ")[0], input.split("/"));
  if (t === "git" || op.startsWith("git ")) {
    if (/^\w·\w·\w$/.test(input))
      return chart("index", "Git", input.split("·"));
    const refs = input.split(/, | → | · /);
    return chart(
      "refs",
      op.startsWith("git push")
        ? "Local → origin"
        : op.includes("merge")
          ? "Merge"
          : "Git",
      refs,
    );
  }
  if (t === "typescript" || op.startsWith("<Count"))
    return chart("types", word("Pemeriksaan tipe", "Type check"), [
      input,
      op,
      output,
    ]);
  if (t === "dsa" && op.includes("n²"))
    return chart("grid", "n × n", Array(x * x).fill(""));
  if (op.startsWith("factorial"))
    return chart(
      "product",
      "n!",
      Array.from({ length: x }, (_, i) => String(x - i)),
    );
  if (op.startsWith("push(7)"))
    return chart(
      "capacity",
      "size / capacity",
      Array(x === y ? 2 * y : y).fill(""),
      x,
    );
  if (op.includes("head.next"))
    return chart("links", "next", output.split(" → "), 1);
  if (op.startsWith("fib(")) return flow("Cache", "fib(3)", input, output);
  if (t === "react") {
    if (
      op.startsWith("setN") ||
      op.startsWith("dispatch") ||
      op.includes("count++")
    ) {
      const start = input.includes("click") ? 0 : x;
      const queue = input.includes("click")
        ? Array.from({ length: x }, (_, i) => String(i + 1))
        : op.includes("same click")
          ? [output, output]
          : [output];
      return chart(
        "state",
        op.includes("same click") ? "n + 1 · n = " + start : "State → Render",
        [String(start), ...queue],
      );
    }
    if (/fetch|useEffect|Suspense|ErrorBoundary|useMemo/.test(op))
      return chart("state", "React", [input, ...output.split(" → ")]);
    if (!input.startsWith("["))
      return flow(
        /Props|<\w+ /.test(input) ? "Props → Render" : "React",
        input,
        op,
        output,
      );
  }
  if (op === "event loop" || op.includes("FIFO"))
    return chart("queue", "Event loop", output.split(/ → | /));
  if (
    (t === "laravel" ||
      t === "node" ||
      t === "mulai-ngoding" ||
      t === "javascript" ||
      t === "php") &&
    /GET |POST |HTTP|status|middleware|DNS|^Browser|req\.|express\.|res\.|^next\(|^session |^loading|response\(/.test(
      input + " " + op,
    )
  )
    return chart(
      "network",
      op.includes("DNS") ? "DNS" : t === "laravel" ? "Laravel" : "HTTP",
      [input, output],
    );
  if (/await |Promise\.|Task\.|Future\.|<-ch/.test(op + " " + input))
    return chart("queue", op.includes("<-") ? "Channel" : "Async", [
      input,
      op,
      output,
    ]);
  if (
    /^(?:int |double )?a=9, b=2$/.test(input) ||
    /^(n ~\/ 2|n \/ 2)$/.test(op)
  )
    return chart(
      "pairs",
      word("Kelompok dua", "Pairs"),
      Array(x).fill(""),
      output.includes(".") ? 1 : 0,
    );
  const list = input.match(/^(?:(?:const|let) \w+=)?\[([^\]]*)\];?$/);
  if (list && !list[1].includes("=>")) {
    const cells = list[1] ? list[1].split(",") : [];
    if (/pop\(|return g/.test(op))
      return chart("stack", "LIFO", cells, cells.length - 1);
    if (/dequeue|remove\(0/.test(op)) return chart("line", "FIFO", cells, 0);
    if (/a\[(-?\d+)\]/.test(op))
      return chart(
        "cells",
        op,
        cells,
        op.includes("-1") ? cells.length - 1 : 1,
      );
    if (op === "max(a)")
      return chart("max", "max", cells, cells.indexOf(output));
    if (/sum|reduce/.test(op))
      return chart("sum", op.includes("x*2") ? "Σ (x × 2)" : "Σ", cells);
    if (/\bset\b|Set|toSet/.test(op)) return chart("unique", "Set", cells);
    if (/append|push_back|Add\(|setList|concat/.test(op)) {
      const extra = output.startsWith("[")
        ? output.slice(1, -1).split(",").at(-1)!
        : '"B"';
      return chart("append", "+", [...cells, extra], cells.length);
    }
    if (/break/.test(op))
      return chart(
        "break",
        "x > 4",
        cells,
        cells.findIndex((v) => Number(v) > 4),
      );
    return chart(
      "cells",
      /map|filter|Where/.test(op) ? "map / filter" : "[ ]",
      cells,
    );
  }
  if (op === "x,y = y,x") return chart("swap", "x ↔ y", [String(x), String(y)]);
  if (/while|for n < 5/.test(op)) {
    const delta = op.includes("-=2") ? -2 : op.includes("--") ? -1 : 1;
    const limit = op.includes("< 5") ? 5 : delta === 1 ? 3 : 0;
    const states = [x];
    for (
      let i = x;
      (delta > 0 ? i < limit : i > limit) && states.length < 12;
      i += delta
    )
      states.push(i + delta);
    return chart(
      "steps",
      delta === 1 ? "+1" : String(delta),
      states.map(String),
    );
  }
  if (op.includes("range(1,n)") && output === "[1]")
    return flow("range", input, "1 < 2", output);
  if (op.includes("range(1,n)"))
    return chart("steps", "range", output.slice(1, -1).split(","));
  if (op === "s[1:4]" || /strlen|s\.size|r\.len|s\.strip|toUpperCase/.test(op))
    return chart("chars", op, Array.from(q ?? input), op === "s[1:4]" ? 1 : -1);
  if (op.includes("n-- → printf"))
    return flow("n--", String(x), String(x) + " − 1", output);
  if (op.includes("cout"))
    return chart("print", "std::cout", [q ?? input, '"++"']);
  if (op.startsWith("echo ")) return chart("print", "echo", [q ?? input]);
  if (op === "(x+=2)" || op === "x=x+3" || /^[nx] \+= [12]$/.test(op)) {
    if (output.startsWith("E"))
      return chart("types", "Rust", [input, op, output]);
    const variable = input.match(/[nx](?=\s*=)/)?.[0] ?? "x";
    return chart("state", variable, [
      variable + " = " + x,
      x + " + " + op.match(/\d+/)?.[0],
      variable + " = " + output,
    ]);
  }
  if (op.startsWith("printf") && input.includes("ASCII"))
    return chart("ascii", "ASCII", ["64", "65", "66", "67"], x - 64);
  if (/\*p |int&|a=&|std::move|let b=a|var b=a/.test(op))
    return flow(word("Memori", "Memory"), input, op, output);
  if (
    /if\b|switch|\?|>=|===|isEven|^◇|IF |< 18|expect\(|match x|validation/.test(
      op,
    )
  )
    return chart("branch", word("Keputusan", "Decision"), [input, output]);
  if (/(parse|Parse|Atoi|\bint\(|nextInt|typeof|JSON)/.test(op))
    return chart("types", word("Tipe data", "Data type"), [input, op, output]);
  if (
    /\b(print|println|printf|echo|WriteLine|Println|cout)\b|^\("Hi "/.test(op)
  ) {
    const args = op.includes("Hi")
      ? ['"Hi"', q !== undefined ? '"' + q + '"' : input]
      : [q !== undefined ? '"' + q + '"' : input];
    return chart("print", op.includes("echo") ? "echo" : "stdout", args);
  }
  const mul = word("Perkalian", "Multiply");
  if (/Square\(/.test(input) || /square\(x\)|n\*n/.test(op))
    return flow(mul, String(x), "× " + x, output);
  if (
    /w\*h|price\*qty|\.W \*|\.w \*|Price \*|n\*sizeof|\bp\*n|Σ min|total · min|weekly practice/.test(
      op + input,
    ) &&
    Number.isFinite(x) &&
    Number.isFinite(y) &&
    x * y === parseFloat(output)
  )
    return flow(mul, String(x), "× " + y, output);
  if (
    /twice|double|DoubleIt|triple|\.width \*|\.qty \*|n \*=|qty \*|price \*|x=>x\*|n=>n\*/.test(
      op + input,
    ) &&
    x &&
    Number.isFinite(Number(output)) &&
    [2, 3, 5, 8].includes(Number(output) / x)
  )
    return flow(
      word("Parameter", "Parameter"),
      String(x),
      "× " + Number(output) / x,
      output,
    );
  if (/^\w+\(\d+\)$/.test(input) && op.includes("n=2"))
    return flow("p · n", String(x), "× 2", output);
  if (op.startsWith("(area("))
    return flow("w · h", "w=2, h=3", second ? "2 × (2 + 3)" : "2 × 3", output);
  if (op === "(cost())") return flow("n", "n = " + x, x + " × 3", output);
  if (op === "divmod(a,3)" || op === "(n%4)")
    return chart(
      "remainder",
      "%",
      Array(x).fill(""),
      op === "divmod(a,3)" ? 3 : 4,
    );

  if (/\.\w+|\[["']/.test(op) && /\{|\[|\(|\./.test(input))
    return chart("object", word("Akses data", "Data access"), [
      input,
      op,
      output,
    ]);
  if (input.includes(" → ") || op.includes(" → "))
    return chart(
      "steps",
      word("Urutan", "Sequence"),
      (input.includes(" → ") ? input : op).split(" → "),
    );
  return chart(
    "register",
    /error|Exception|^E0/i.test(output)
      ? word("Periksa kode", "Check code")
      : word("Eksekusi", "Execution"),
    [input, op, output],
  );
}
export type Trace = ReturnType<typeof trace>;
