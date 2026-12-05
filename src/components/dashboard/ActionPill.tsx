"use client";

import { ArrowCircleRight, PencilSimpleLine } from "@phosphor-icons/react";
import Link from "next/link";
import { Popover } from "radix-ui";

type ActionPillProps = { label: string; lessonHref: string; exercisesHref: string };

export function ActionPill({ label, lessonHref, exercisesHref }: ActionPillProps) {
  const options = [
    { href: lessonHref, text: "Lanjut materi", Icon: ArrowCircleRight },
    { href: exercisesHref, text: "Kerjakan latihan", Icon: PencilSimpleLine },
  ];
  return (
    <Popover.Root>
      <Popover.Trigger className="relative z-10 inline-flex h-9 cursor-pointer items-center rounded-pill bg-accent-pink px-4 text-small font-semibold text-ink transition-transform duration-150 active:scale-[0.97]">
        {label}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side="top"
          align="end"
          sideOffset={8}
          className="z-50 flex origin-bottom-right animate-pop-in gap-1 rounded-pill bg-surface p-1.5 shadow-float"
        >
          {options.map(({ href, text, Icon }) => (
            <Link
              key={text}
              href={href}
              className="flex h-9 items-center gap-1.5 rounded-pill px-3 text-small font-semibold hover:bg-surface-muted"
            >
              <Icon weight="fill" size={16} aria-hidden="true" />
              {text}
            </Link>
          ))}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
