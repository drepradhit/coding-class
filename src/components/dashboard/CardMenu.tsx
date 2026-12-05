"use client";

import { ArrowSquareOut, DotsThreeVertical, LinkSimple } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { DropdownMenu } from "radix-ui";
import { useToast } from "@/components/ui/Toast";

const itemClass =
  "flex h-10 cursor-pointer items-center gap-2.5 rounded-input px-3 text-small font-semibold outline-none data-highlighted:bg-surface-muted";

export function CardMenu({ href, title }: { href: string; title: string }) {
  const { show } = useToast();
  const router = useRouter();
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={`Menu untuk ${title}`}
        className="relative z-10 grid size-10 shrink-0 cursor-pointer place-items-center rounded-pill border border-border bg-surface transition-transform duration-150 hover:bg-surface-muted active:scale-[0.97]"
      >
        <DotsThreeVertical weight="bold" size={20} aria-hidden="true" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-50 min-w-48 origin-top-right animate-pop-in rounded-media bg-surface p-1.5 shadow-float"
        >
          <DropdownMenu.Item className={itemClass} onSelect={() => router.push(href)}>
            <ArrowSquareOut weight="bold" size={16} aria-hidden="true" />
            Buka materi
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className={itemClass}
            onSelect={async () => {
              try {
                await navigator.clipboard.writeText(new URL(href, location.origin).href);
                show("Link materi disalin");
              } catch {
                show("Gagal menyalin link");
              }
            }}
          >
            <LinkSimple weight="bold" size={16} aria-hidden="true" />
            Salin link
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
