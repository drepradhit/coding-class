"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

type Ref = { href: string; title: string } | null;

export function PrevNext({ prev, next }: { prev: Ref; next: Ref }) {
  const router = useRouter();

  // ← → move between lessons (PRD F-48), but never while typing or inside an editor.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable], .cm-editor")) return;
      if (e.key === "ArrowLeft" && prev) router.push(prev.href);
      if (e.key === "ArrowRight" && next) router.push(next.href);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router]);

  const card = "group flex min-h-20 flex-1 flex-col justify-center gap-0.5 rounded-pill bg-surface-muted px-7 py-4 transition-transform duration-200 hover:-translate-y-0.5";
  return (
    <nav aria-label="Materi sebelumnya dan berikutnya" className="mt-12 flex flex-col gap-3 sm:flex-row">
      {prev ? (
        <Link href={prev.href} className={card}>
          <span className="flex items-center gap-1.5 text-tiny text-secondary">
            <ArrowLeft weight="bold" size={14} aria-hidden="true" /> Sebelumnya
          </span>
          <span className="text-title">{prev.title}</span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {next && (
        <Link href={next.href} className={cn(card, "items-end bg-ink text-right text-on-dark")}>
          <span className="flex items-center gap-1.5 text-tiny text-on-dark/80">
            Berikutnya <ArrowRight weight="bold" size={14} aria-hidden="true" />
          </span>
          <span className="text-title">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
