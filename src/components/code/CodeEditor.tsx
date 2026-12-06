"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type EditorType from "./Editor";

const Editor = dynamic(() => import("./Editor"), { ssr: false });

/**
 * The code is painted as plain text right away (fast LCP, readable before JS loads);
 * CodeMirror mounts on top of it once its chunk arrives.
 */
export function CodeEditor(props: ComponentProps<typeof EditorType>) {
  return (
    <div className="relative h-full min-h-0">
      <pre aria-hidden="true" className="absolute inset-0 overflow-hidden bg-code-bg py-4 pr-4 pl-11 font-mono text-[14px] leading-[1.65] whitespace-pre-wrap text-on-dark/80">
        {props.value}
      </pre>
      <div className="relative h-full">
        <Editor {...props} />
      </div>
    </div>
  );
}
