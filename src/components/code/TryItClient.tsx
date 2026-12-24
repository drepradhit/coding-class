"use client";

import { ArrowsOut, Play, X } from "@phosphor-icons/react";
import { Dialog } from "radix-ui";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import type { Files, RunnerId } from "@/lib/runners/types";
import { CodeBlock } from "./CodeBlock";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Workspace } from "./Workspace";

type TryItClientProps = { initial: Files; lang: string; runner: RunnerId; preview: string; answers?: string; children?: ReactNode };

export function TryItClient({ initial, lang, runner, preview, answers, children }: TryItClientProps) {
  const m = useMessages();
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(false);
  const [files, setFiles] = useState(initial);

  if (!open)
    return (
      <CodeBlock
        data-code={preview}
        data-lang={lang}
        actions={
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-7 max-md:h-11 cursor-pointer items-center gap-1.5 rounded-control bg-surface-sunken px-3 text-tiny text-primary transition-transform active:scale-[0.97]"
          >
            <Play weight="fill" size={12} aria-hidden="true" />
            {m.code.tryIt}
          </button>
        }
      >
        {children ?? <code>{preview}</code>}
      </CodeBlock>
    );

  const fullButton = (
    <Button variant="secondary" size="sm" onClick={() => setFull(true)}>
      <ArrowsOut weight="bold" size={14} aria-hidden="true" />
      {m.code.fullscreen}
    </Button>
  );

  return (
    <div className="my-6 rounded-card bg-surface-muted p-3">
      <Workspace files={files} onFilesChange={setFiles} initial={initial} runner={runner} answers={answers} extra={fullButton} devices={runner === "html"} />
      <Dialog.Root open={full} onOpenChange={setFull}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/40" />
          <Dialog.Content className="fixed inset-2 z-50 flex animate-pop-in flex-col gap-3 rounded-card bg-surface p-4 shadow-menu md:inset-6 md:p-6">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-h3">{m.code.tryIt}</Dialog.Title>
              <Dialog.Close asChild>
                <IconButton aria-label={m.code.closeFullscreen}>
                  <X weight="bold" size={18} aria-hidden="true" />
                </IconButton>
              </Dialog.Close>
            </div>
            <Dialog.Description className="sr-only">{m.code.fullscreenDesc}</Dialog.Description>
            <Workspace files={files} onFilesChange={setFiles} initial={initial} runner={runner} answers={answers} layout="page" devices={runner === "html"} className="flex-1" />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
