/**
 * "Arrange the code": a stable shuffle of line indices, seeded by the exercise id so the server
 * and the browser render the same order. Never returns the solved order.
 */
export function shuffleLines(id: string, n: number): number[] {
  let seed = [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  if (order.every((v, i) => v === i)) order.push(order.shift()!);
  return order;
}

/** Per position: does the placed line match? Compared by text, so identical lines are interchangeable. */
export function checkOrder(lines: string[], order: number[]): boolean[] {
  return order.map((v, i) => lines[v] === lines[i]);
}
