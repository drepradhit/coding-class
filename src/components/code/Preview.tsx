"use client";

import { useEffect, useRef } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import type { LogEntry } from "@/lib/runners/types";

type PreviewProps = { srcdoc: string; runKey: number; onLog: (l: LogEntry) => void };

/** Sandboxed without allow-same-origin: user code gets an opaque origin and can't touch this site's storage or cookies. */
export const PREVIEW_SANDBOX = "allow-scripts allow-modals allow-forms allow-popups";

export function Preview({ srcdoc, runKey, onLog }: PreviewProps) {
  const m = useMessages();
  const ref = useRef<HTMLIFrameElement>(null);
  const logRef = useRef(onLog);
  useEffect(() => {
    logRef.current = onLog;
  }, [onLog]);
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.source !== ref.current?.contentWindow || e.data?.source !== "cc-console") return;
      logRef.current({ level: e.data.level, text: String(e.data.text) });
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
  return (
    <iframe
      key={runKey}
      ref={ref}
      title={m.code.preview}
      sandbox={PREVIEW_SANDBOX}
      srcDoc={srcdoc}
      className="size-full rounded-card bg-surface"
    />
  );
}
