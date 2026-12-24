"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

type Ref = { href: string; title: string } | null;

export function PrevNext({ prev, next }: { prev: Ref; next: Ref }) {
  const router = useRouter();
  const m = useMessages();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable], .cm-editor, [role=separator]")) return;
      // An open tool panel uses the arrow keys itself.
      if ("tool" in document.documentElement.dataset) return;
      if (e.key === "ArrowLeft" && prev) router.push(prev.href);
      if (e.key === "ArrowRight" && next) router.push(next.href);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router]);

  const card = "group flex min-h-20 flex-1 flex-col justify-center gap-0.5 pixel bg-surface-muted px-6 py-4 transition-colors duration-150 hover:bg-surface-sunken";
  return (
    <nav aria-label={m.lesson.prevNext} className="mt-12 flex flex-col gap-3 sm:flex-row">
      {prev ? (
        <Link href={prev.href} className={card}>
          <span className="flex items-center gap-1.5 text-tiny text-secondary">
            <ArrowLeft weight="bold" size={14} aria-hidden="true" /> {m.lesson.prev}
          </span>
          <span className="text-title">{prev.title}</span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {next && (
        <Link href={next.href} className={cn(card, "items-end bg-teal-700 text-right text-on-accent hover:bg-teal-800")}>
          <span className="flex items-center gap-1.5 text-tiny text-on-accent">
            {m.lesson.next} <ArrowRight weight="bold" size={14} aria-hidden="true" />
          </span>
          <span className="text-title">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
