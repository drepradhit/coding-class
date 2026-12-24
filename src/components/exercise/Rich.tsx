import type { ReactNode } from "react";

// Bold may still be open while Bit types the text out, so the end of the text closes it too.
const MARK = /`([^`]+)`|\*\*((?:`[^`]*`|[^*`])+)(?:\*\*|\*?$)/g;

/** Text with `code` and **bold**, the two marks exercises use. */
export function Rich({ text }: { text: string }): ReactNode {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const m of text.matchAll(MARK)) {
    parts.push(
      text.slice(at, m.index),
      m[1] ? (
        <code key={m.index} className="bg-surface-sunken px-1 font-mono text-[0.9em]">
          {m[1]}
        </code>
      ) : (
        <strong key={m.index}>
          <Rich text={m[2]!} />
        </strong>
      ),
    );
    at = m.index + m[0].length;
  }
  return [...parts, text.slice(at)];
}

/** The same text without its marks, for places that show plain text. */
export const plain = (text: string): string => text.replace(MARK, (_, code?: string, bold?: string) => code ?? plain(bold!));
