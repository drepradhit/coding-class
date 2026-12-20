"use client";

import { BookOpenText, KeyReturn, MagnifyingGlass, PencilSimpleLine, TextAlignLeft, X } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { useEffect, useId, useRef, useState } from "react";
import type { SearchItem } from "@/app/search-index.json/route";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import type { Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";
import { GROUPS, mergeResults, plainExcerpt, searchIndex, type Result } from "./search";

type Pagefind = {
  search: (q: string) => Promise<{
    results: { data: () => Promise<{ url: string; excerpt: string; meta: { title?: string }; filters: { tipe?: string[] } }> }[];
  }>;
};

const ICON = { Materi: TextAlignLeft, Referensi: BookOpenText, Latihan: PencilSimpleLine };

const engines: Partial<Record<Locale, Promise<{ pagefind: Pagefind | null; index: SearchItem[] }>>> = {};
function loadEngine(locale: Locale) {
  return (engines[locale] ??= (async () => {
    const index: SearchItem[] = await fetch(`/search-index.json?lang=${locale}`).then((r) => r.json()).catch(() => []);
    try {
      const url = `/pagefind/${locale}/pagefind.js`;
      const pagefind = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url)) as Pagefind;
      return { pagefind, index };
    } catch {
      return { pagefind: null, index };
    }
  })());
}

async function run(q: string, locale: Locale): Promise<Result[]> {
  const { pagefind, index } = await loadEngine(locale);
  if (!pagefind) return searchIndex(index, q);
  const res = await pagefind.search(q);
  const data = await Promise.all(res.results.slice(0, 24).map((r) => r.data()));
  const fullText = data.map((d): Result => {
    const href = d.url.replace(/\.html$/, "");
    const hit = index.find((i) => i.href === href);
    const type = (d.filters.tipe?.[0] as Result["type"]) ?? hit?.type ?? "Materi";
    return { type, title: hit?.title ?? d.meta.title ?? href, href, track: hit?.track ?? "", excerpt: plainExcerpt(d.excerpt) };
  });
  return mergeResults(index, q, fullText);
}

export function CommandPalette() {
  const router = useRouter();
  const locale = useLocale();
  const m = useMessages();
  const t = m.search;
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
  const reqId = useRef(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("cc:search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cc:search", onOpen);
    };
  }, []);

  async function search(value: string) {
    setQ(value);
    setActive(0);
    const id = ++reqId.current;
    if (!value.trim()) return setResults([]);
    setLoading(true);
    const r = await run(value, locale).catch(() => []);
    if (id !== reqId.current) return;
    setResults(r);
    setLoading(false);
  }

  const groups = GROUPS.filter((g) => results.some((r) => r.type === g)).sort(
    (a, b) => results.findIndex((r) => r.type === a) - results.findIndex((r) => r.type === b),
  );
  const ordered = groups.flatMap((g) => results.filter((r) => r.type === g));
  const go = (r?: Result) => {
    if (!r) return;
    setOpen(false);
    router.push(r.href);
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) void loadEngine(locale);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-4 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[min(92vw,640px)] -translate-x-1/2 animate-pop-in flex-col overflow-hidden rounded-card bg-surface shadow-menu sm:top-[10vh] sm:max-h-[75vh]"
        >
          <Dialog.Title className="sr-only">{t.title}</Dialog.Title>
          <div className="flex shrink-0 items-center gap-2 border-b border-border pr-1 pl-3 sm:gap-3 sm:px-5">
            <MagnifyingGlass weight="bold" size={20} aria-hidden="true" className="shrink-0 text-muted" />
            <input
              autoFocus
              role="combobox"
              aria-expanded={ordered.length > 0}
              aria-controls={listId}
              aria-activedescendant={ordered[active] ? `${listId}-${active}` : undefined}
              aria-label={t.keyword}
              placeholder={t.field}
              value={q}
              onChange={(e) => void search(e.target.value)}
              onKeyDown={(e) => {
                if (!["ArrowDown", "ArrowUp", "Enter"].includes(e.key)) return;
                e.preventDefault();
                if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, ordered.length - 1));
                if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
                if (e.key === "Enter") go(ordered[active]);
              }}
              className="h-14 min-w-0 flex-1 bg-transparent text-body-lg outline-none focus-visible:shadow-none"
            />
            <Dialog.Close aria-label={m.nav.close} className="grid size-11 cursor-pointer place-items-center hover:bg-surface-muted">
              <X size={20} weight="bold" aria-hidden="true" className="sm:hidden" />
              <kbd className="hidden bg-surface-muted px-2 py-1 text-tiny text-secondary sm:block">Esc</kbd>
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto p-2">
            {!q.trim() && <p className="p-4 text-small text-secondary">{t.empty}</p>}
            {q.trim() && !loading && ordered.length === 0 && (
              <p role="status" className="p-4 text-small text-secondary">
                {t.none(q)}
              </p>
            )}
            <ul id={listId} role="listbox" aria-label={t.results}>
              {groups.map((g) => {
                const items = ordered.filter((r) => r.type === g);
                if (!items.length) return null;
                const Icon = ICON[g];
                return (
                  <li key={g} role="presentation">
                    <p className="px-3 pt-3 pb-1 text-tiny text-secondary">{t.groups[g]}</p>
                    <ul role="presentation">
                      {items.map((r) => {
                        const i = ordered.indexOf(r);
                        return (
                          <li
                            key={r.href}
                            id={`${listId}-${i}`}
                            role="option"
                            aria-selected={i === active}
                            onMouseEnter={() => setActive(i)}
                            onClick={() => go(r)}
                            className={cn("flex cursor-pointer items-center gap-3 rounded-card px-3 py-2.5", i === active && "bg-surface-muted")}
                          >
                            <Icon weight="fill" size={18} aria-hidden="true" className="shrink-0" />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-semibold">{r.title}</span>
                              <span className="block truncate text-small text-secondary">{r.excerpt}</span>
                            </span>
                            {i === active && (
                              <span className="grid h-6 place-items-center rounded-md border border-border bg-surface px-2" aria-hidden="true">
                                <KeyReturn weight="bold" size={14} />
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
