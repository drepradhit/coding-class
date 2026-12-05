import { Play } from "@phosphor-icons/react/dist/ssr";
import { siCss, siHtml5, siJavascript } from "simple-icons";
import { Avatar } from "@/components/ui/Avatar";
import { buttonClasses } from "@/components/ui/Button";
import { TechIcon } from "@/components/shell/TechIcon";
import { cn } from "@/lib/utils";

const LANGS = [
  { id: "html", label: "HTML", icon: siHtml5 },
  { id: "css", label: "CSS", icon: siCss },
  { id: "js", label: "JS", icon: siJavascript },
];

/** Plain GET form: /playground reads ?lang=&code= (built in M4), works without JS. */
export function QuickPlaygroundBar({ name }: { name: string }) {
  return (
    <form
      action="/playground"
      className="z-20 flex flex-col gap-4 rounded-card bg-surface-muted p-5 xl:sticky xl:bottom-6 xl:-mb-[76px] xl:shadow-float"
    >
      <div className="flex items-center gap-3">
        <Avatar name={name} size={36} />
        <label htmlFor="quick-code" className="sr-only">
          Kode untuk dijalankan
        </label>
        <input
          id="quick-code"
          name="code"
          autoComplete="off"
          spellCheck={false}
          placeholder="Tulis kode lalu jalankan…"
          className="h-11 min-w-0 flex-1 rounded-pill bg-surface px-5 font-mono text-small placeholder:font-sans placeholder:text-secondary focus-visible:shadow-[0_0_0_2px_var(--ink)]"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <fieldset className="flex flex-wrap gap-1">
          <legend className="sr-only">Bahasa</legend>
          {LANGS.map((l, i) => (
            <label
              key={l.id}
              className={cn(
                "flex h-9 cursor-pointer items-center gap-2 rounded-pill px-3 text-small font-semibold text-primary hover:bg-surface",
                "has-checked:bg-surface has-focus-visible:shadow-[var(--ring-focus)]",
              )}
            >
              <input type="radio" name="lang" value={l.id} defaultChecked={i === 0} className="sr-only" />
              <TechIcon icon={l.icon} size={16} />
              {l.label}
            </label>
          ))}
        </fieldset>
        <button type="submit" className={cn(buttonClasses("primary"), "px-7")}>
          <Play weight="fill" size={16} aria-hidden="true" />
          Jalankan
        </button>
      </div>
    </form>
  );
}
