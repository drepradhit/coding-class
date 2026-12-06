import type { ReactNode } from "react";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { DEFAULT_AVATAR } from "@/lib/avatar";

/**
 * A small illustrated moment: a character acting something out, with a speech bubble.
 * The caption (children) carries the meaning; the picture is decoration.
 */
export function Scene({ who = "bit", action = "idle", say, children }: { who?: "bit" | "kamu"; action?: BuddyAction; say?: string; children: ReactNode }) {
  return (
    <figure className="pixel my-8 flex flex-col overflow-hidden bg-surface">
      <div className="relative isolate flex h-48 items-end justify-center bg-page">
        <PixelIcon name="cloud" size={56} className="absolute top-4 right-6 -z-10" />
        <PixelIcon name="cloud" size={36} className="absolute top-10 left-8 -z-10 opacity-80" />
        <Buddy avatar={who === "bit" ? DEFAULT_AVATAR : undefined} action={action} say={say} interactive className="relative h-24" />
      </div>
      <div aria-hidden="true" className="h-5 border-y-[3px] border-ink bg-dirt shadow-[inset_0_5px_0_var(--teal-400)]" />
      <figcaption className="px-5 py-4 text-body-lg [&>p]:m-0">{children}</figcaption>
    </figure>
  );
}
