export function shuffleLines(id: string, n: number): number[] {
  let seed = [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  if (order.every((v, i) => v === i)) order.push(order.shift()!);
  return order;
}

export const independent: Record<string, number[][]> = {
  "typescript-interface-06": [[1, 2]],
};
export function checkOrder(
  lines: string[],
  order: number[],
  id = "",
): boolean[] {
  if (
    order.length !== lines.length ||
    new Set(order).size !== lines.length ||
    order.some((n) => !Number.isInteger(n) || n < 0 || n >= lines.length)
  )
    return lines.map(() => false);
  const groups = independent[id] ?? [];
  return order.map(
    (v, i) =>
      lines[v] === lines[i] ||
      groups.some((group) => group.includes(i) && group.includes(v)),
  );
}
export function initialOrder(id: string, lines: string[]) {
  const order = shuffleLines(id, lines.length);
  if (checkOrder(lines, order, id).every(Boolean)) {
    const i = order.findIndex(
      (_, i) =>
        i > 0 &&
        lines[i] !== lines[0] &&
        !independent[id]?.some((g) => g.includes(0) && g.includes(i)),
    );
    if (i > 0) [order[0], order[i]] = [order[i]!, order[0]!];
  }
  return order;
}
