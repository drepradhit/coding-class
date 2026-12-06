import type { ReactNode } from "react";
import { Buddy } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { DEFAULT_AVATAR } from "@/lib/avatar";
import { cn } from "@/lib/utils";

const WHO = {
  bit: { name: "Bit", right: false },
  kamu: { name: "Kamu", right: true },
  komputer: { name: "Komputer", right: false },
};

/** A short conversation that explains an idea. Lines are real text; the characters are decoration. */
export function Chat({ children }: { children: ReactNode }) {
  return <div className="my-8 flex flex-col gap-4">{children}</div>;
}

/** One line in a <Chat>. Bit is the mentor, "kamu" is the reader's own character. */
export function Say({ who = "bit", children }: { who?: keyof typeof WHO; children: ReactNode }) {
  const w = WHO[who] ?? WHO.bit;
  return (
    <div className={cn("flex items-end gap-3", w.right && "flex-row-reverse")}>
      <span className="pixel flex size-14 shrink-0 items-end justify-center bg-page">
        {who === "komputer" ? (
          <PixelIcon name="pc" size={36} className="mb-2" />
        ) : (
          <Buddy avatar={who === "bit" ? DEFAULT_AVATAR : undefined} interactive className="h-12" />
        )}
      </span>
      <div className={cn("pixel max-w-[85%] bg-surface px-4 py-2.5", w.right ? "bg-teal-50" : who === "komputer" ? "bg-sky-50" : "bg-surface")}>
        <p className="font-pixel text-body text-secondary">{w.name}</p>
        <div className="text-body-lg leading-snug [&>p]:m-0">{children}</div>
      </div>
    </div>
  );
}
