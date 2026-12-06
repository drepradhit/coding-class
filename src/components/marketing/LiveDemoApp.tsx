"use client";

import { useState } from "react";
import { Workspace } from "@/components/code/Workspace";
import type { Files } from "@/lib/runners/types";

const START: Files = {
  html: '<h1>Warung Kopi Senja</h1>\n<p>Buka setiap hari, jam 7 pagi.</p>\n<button>Pesan kopi</button>',
  css: "body {\n  font-family: system-ui, sans-serif;\n  padding: 20px;\n}\n\nh1 {\n  color: #c4452d;\n}\n\nbutton {\n  padding: 10px 18px;\n  border: 0;\n  border-radius: 10px;\n  background: #2a7d6d;\n  color: white;\n}",
};

/** A real, runnable editor on the landing page: the product shown, not described. */
export default function LiveDemoApp() {
  const [files, setFiles] = useState(START);
  return (
    <div className="rounded-panel border border-border bg-page p-3">
      <Workspace files={files} onFilesChange={setFiles} initial={START} runner="html" />
    </div>
  );
}
