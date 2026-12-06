"use client";

import { ShareNetwork } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Workspace } from "@/components/code/Workspace";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import type { Files } from "@/lib/runners/types";
import { decodeShare, encodeShare } from "@/lib/share";
import { STARTER } from "./starter";

const STORAGE_KEY = "cc-playground-v1";

type Initial = { files: Files; shared: boolean; brokenShare: boolean };

// Client-only (loaded with ssr: false), so reading location/localStorage during init is safe.
function readInitial(): Initial {
  const hash = location.hash.startsWith("#code=") ? location.hash.slice(6) : "";
  if (hash) {
    const shared = decodeShare(hash);
    if (shared) return { files: { html: "", css: "", js: "", ...shared }, shared: true, brokenShare: false };
  }
  const q = new URLSearchParams(location.search);
  const lang = q.get("lang");
  const code = q.get("code");
  if (code && (lang === "html" || lang === "css" || lang === "js"))
    return { files: { html: "", css: "", js: "", [lang]: code }, shared: false, brokenShare: !!hash };
  try {
    const saved = decodeShare(localStorage.getItem(STORAGE_KEY) ?? "");
    if (saved) return { files: { html: "", css: "", js: "", ...saved }, shared: false, brokenShare: !!hash };
  } catch {
    // Storage blocked (private mode): fall through to the starter.
  }
  return { files: STARTER, shared: false, brokenShare: !!hash };
}

export default function PlaygroundApp() {
  const [init] = useState(readInitial);
  const [files, setFiles] = useState(init.files);
  const { show } = useToast();
  const t = useMessages().playground;

  useEffect(() => {
    if (init.brokenShare) show(t.badLink);
  }, [init.brokenShare, show, t]);

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, encodeShare(files));
      } catch {
        // Autosave is best-effort.
      }
    }, 500);
    return () => clearTimeout(id);
  }, [files]);

  async function share() {
    const url = `${location.origin}/playground#code=${encodeShare(files)}`;
    history.replaceState(null, "", url);
    try {
      await navigator.clipboard.writeText(url);
      show(t.copied);
    } catch {
      show(t.copyManually);
    }
  }

  return (
    <Workspace
      files={files}
      onFilesChange={setFiles}
      initial={init.shared ? init.files : STARTER}
      runner="html"
      layout="page"
      runOnMount={!init.shared}
      className="h-[calc(100dvh-15rem)] min-h-[520px] md:h-[calc(100dvh-14rem)]"
      extra={
        <Button variant="secondary" size="sm" onClick={share}>
          <ShareNetwork weight="bold" size={14} aria-hidden="true" />
          {t.share}
        </Button>
      }
    />
  );
}
