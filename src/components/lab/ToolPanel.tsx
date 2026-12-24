"use client";

import { CaretDown, X } from "@phosphor-icons/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { create } from "zustand";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";

const WIDE = "(min-width: 1024px)";
const MIN = 30;
const MAX = 70;

type Lab = { owner: symbol | null; opener: HTMLElement | null; pushed: boolean; width: number };
const useLab = create<Lab>()(() => ({ owner: null, opener: null, pushed: false, width: 50 }));

const hide = () => useLab.setState({ owner: null, pushed: false });

/** Only one tool is open at a time; showing another one replaces it. */
export function useToolPanel() {
  const [owner] = useState(() => Symbol("lab"));
  const open = useLab((s) => s.owner === owner);
  return {
    open,
    show(opener: HTMLElement) {
      // On a phone the panel covers the page, so Back should close it before leaving the lesson.
      const pushed = !matchMedia(WIDE).matches;
      if (pushed) history.pushState(null, "");
      useLab.setState({ owner, opener, pushed });
    },
    close() {
      if (useLab.getState().pushed) history.back();
      else hide();
    },
  };
}

function subscribeWide(cb: () => void) {
  const mq = matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

// The visual viewport is the part of the screen the phone keyboard leaves free.
function subscribeViewport(cb: () => void) {
  const v = window.visualViewport;
  v?.addEventListener("resize", cb);
  v?.addEventListener("scroll", cb);
  return () => {
    v?.removeEventListener("resize", cb);
    v?.removeEventListener("scroll", cb);
  };
}
const viewport = () => `${window.visualViewport?.offsetTop ?? 0}|${window.visualViewport?.height ?? window.innerHeight}`;

export function ToolPanel({
  title,
  closeLabel,
  status,
  task,
  actions,
  onClose,
  children,
}: {
  title: string;
  closeLabel: string;
  status: ReactNode;
  task: ReactNode;
  actions?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  const m = useMessages();
  const panel = useRef<HTMLDivElement>(null);
  const taskId = useId();
  const [showTask, setShowTask] = useState(false);
  const width = useLab((s) => s.width);
  const wide = useSyncExternalStore(subscribeWide, () => matchMedia(WIDE).matches, () => true);
  const [top, height] = useSyncExternalStore(subscribeViewport, viewport, () => "0|0").split("|");

  useEffect(() => {
    window.addEventListener("popstate", hide);
    return () => window.removeEventListener("popstate", hide);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.tool = "";
    const behind = wide ? [] : [...document.body.children].filter((el) => el !== panel.current && !el.hasAttribute("inert"));
    behind.forEach((el) => el.setAttribute("inert", ""));
    return () => {
      delete root.dataset.tool;
      behind.forEach((el) => el.removeAttribute("inert"));
    };
  }, [wide]);

  useEffect(
    () => () => {
      const { opener } = useLab.getState();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    },
    [],
  );

  useEffect(() => {
    document.documentElement.style.setProperty("--tool-w", `${width}vw`);
  }, [width]);

  const resize = (next: number) => useLab.setState({ width: Math.round(Math.min(MAX, Math.max(MIN, next))) });
  function drag(e: React.PointerEvent<HTMLDivElement>) {
    const bar = e.currentTarget;
    bar.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => resize(100 - (ev.clientX / window.innerWidth) * 100);
    bar.addEventListener("pointermove", move);
    bar.addEventListener("lostpointercapture", () => bar.removeEventListener("pointermove", move), { once: true });
  }

  return createPortal(
    <div
      ref={panel}
      role={wide ? "region" : "dialog"}
      aria-modal={wide ? undefined : true}
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      className={cn("fixed z-40 flex min-w-0 flex-col bg-surface", wide ? "inset-y-0 right-0 w-(--tool-w) border-l-[3px] border-ink" : "inset-x-0")}
      style={wide ? undefined : { top: `${top}px`, height: `${height}px` }}
    >
      {wide && (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label={m.lab.resize}
          aria-valuenow={width}
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") resize(width + 5);
            if (e.key === "ArrowRight") resize(width - 5);
          }}
          onPointerDown={drag}
          className="group absolute inset-y-0 -left-3 z-10 flex w-5 cursor-col-resize touch-none items-center justify-center"
        >
          <span className="h-14 w-2 bg-ink transition-colors group-hover:bg-sky-500" />
        </div>
      )}
      <header className="shrink-0 border-b-[3px] border-ink bg-sun-50">
        <div className="flex min-h-14 items-center gap-1 px-1 lg:px-4">
          <button type="button" onClick={onClose} aria-label={closeLabel} className="grid size-11 shrink-0 cursor-pointer place-items-center hover:bg-sun-400">
            <X weight="bold" size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-expanded={showTask}
            aria-controls={taskId}
            onClick={() => setShowTask((v) => !v)}
            className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-2 px-1 py-2 text-left hover:bg-sun-400"
          >
            <span className="min-w-0 flex-1 text-small leading-snug">{status}</span>
            <span className="sr-only">{m.lab.task}</span>
            <CaretDown weight="bold" size={18} aria-hidden="true" className={cn("shrink-0 transition-transform", showTask && "rotate-180")} />
          </button>
          {actions}
        </div>
        <div id={taskId} hidden={!showTask} className="max-h-[45vh] overflow-y-auto border-t-[3px] border-ink bg-surface p-4">
          {task}
        </div>
      </header>
      <div className="min-h-0 flex-1">{children}</div>
    </div>,
    document.body,
  );
}
