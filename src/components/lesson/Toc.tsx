"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type TocItem = { title: string; url: string; items: TocItem[] };

export function Toc({ items }: { items: TocItem[] }) {
  const flat = items.flatMap((i) => [i, ...i.items]);
  const [active, setActive] = useState(flat[0]?.url);

  useEffect(() => {
    const headings = flat
      .map((i) => document.getElementById(i.url.slice(1)))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- headings are fixed per page
  }, []);

  if (!flat.length) return null;
  return (
    <nav aria-labelledby="toc-title" className="flex flex-col gap-3">
      <p id="toc-title" className="text-small font-bold">
        Di halaman ini
      </p>
      <ul className="flex flex-col gap-2 text-small">
        {flat.map((i) => (
          <li key={i.url} className={cn("flex items-start gap-2", items.every((t) => t.url !== i.url) && "pl-3")}>
            <span
              aria-hidden="true"
              className={cn("mt-2 size-1.5 shrink-0 rounded-pill transition-opacity", active === i.url ? "bg-teal-700" : "opacity-0")}
            />
            <a
              href={i.url}
              aria-current={active === i.url ? "location" : undefined}
              className={cn("rounded-control leading-snug", active === i.url ? "font-semibold text-primary" : "text-muted hover:text-primary")}
            >
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
