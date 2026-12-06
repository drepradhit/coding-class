"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

/** The current route as a file path, each folder clickable: you always see where you are. */
export function PathCrumbs() {
  const parts = usePathname().split("/").filter(Boolean);
  return (
    <nav aria-label="Lokasi" className="min-w-0 truncate font-mono text-small text-muted">
      <Link href="/dashboard" className="rounded-control hover:text-primary">
        ~
      </Link>
      {parts.map((p, i) => {
        const href = `/${parts.slice(0, i + 1).join("/")}`;
        const last = i === parts.length - 1;
        return (
          <Fragment key={href}>
            <span aria-hidden="true" className="px-1">/</span>
            {last ? (
              <span aria-current="page" className="text-primary">
                {decodeURIComponent(p)}
              </span>
            ) : (
              <Link href={href} className="rounded-control hover:text-primary">
                {decodeURIComponent(p)}
              </Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
