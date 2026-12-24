"use client";

import { Check, Copy } from "@phosphor-icons/react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const m = useMessages();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          setCopied(false);
        }
      }}
      className="inline-flex h-7 max-md:h-11 cursor-pointer items-center gap-1.5 rounded-control px-2.5 text-tiny text-on-dark/80 hover:bg-white/10 hover:text-on-dark"
    >
      {copied ? <Check weight="bold" size={14} aria-hidden="true" /> : <Copy weight="bold" size={14} aria-hidden="true" />}
      <span aria-live="polite">{copied ? m.code.copied : m.code.copy}</span>
    </button>
  );
}
