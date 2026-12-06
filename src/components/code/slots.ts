import { RangeSetBuilder, StateField, type EditorState, type Extension } from "@codemirror/state";
import { Decoration, EditorView, WidgetType, type DecorationSet } from "@codemirror/view";

const mark = Decoration.line({ class: "cm-slot" });

/** Slot lines as line decorations, mapped through edits so they follow the code. */
const slotField = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update: (v, tr) => v.map(tr.changes),
  provide: (f) => EditorView.decorations.from(f),
});

class Hint extends WidgetType {
  constructor(readonly label: string) {
    super();
  }
  eq(o: Hint) {
    return o.label === this.label;
  }
  toDOM() {
    const s = document.createElement("span");
    s.className = "cm-slot-hint";
    s.textContent = this.label;
    s.setAttribute("aria-hidden", "true");
    return s;
  }
}

/** Line numbers of the slots, top to bottom. */
export function slotLines(state: EditorState): number[] {
  const out: number[] = [];
  state.field(slotField, false)?.between(0, state.doc.length, (from) => {
    const n = state.doc.lineAt(from).number;
    if (out.at(-1) !== n) out.push(n);
  });
  return out;
}

/** Dashed answer boxes on `lines` (1-based); empty ones show `label`. */
export function slots(lines: number[], label: string): Extension {
  return [
    slotField.init((state) => Decoration.set(lines.filter((n) => n <= state.doc.lines).map((n) => mark.range(state.doc.line(n).from)))),
    EditorView.decorations.compute([slotField, "doc"], (state) => {
      const b = new RangeSetBuilder<Decoration>();
      for (const n of slotLines(state)) {
        const line = state.doc.line(n);
        if (!line.text.trim()) b.add(line.to, line.to, Decoration.widget({ widget: new Hint(label), side: 1 }));
      }
      return b.finish();
    }),
    EditorView.baseTheme({
      ".cm-line.cm-slot": {
        outline: "2px dashed var(--sun-400)",
        outlineOffset: "-3px",
        backgroundColor: "color-mix(in srgb, var(--sun-400) 10%, transparent)",
      },
      ".cm-slot-hint": { color: "color-mix(in srgb, var(--sun-400) 75%, transparent)", fontStyle: "italic", pointerEvents: "none" },
    }),
  ];
}

/** Puts `text` in the slot at the cursor if it is empty, else the first empty slot. False when none is free. */
export function fillSlot(view: EditorView, text: string): boolean {
  const { state } = view;
  const empty = slotLines(state).filter((n) => !state.doc.line(n).text.trim());
  const here = state.doc.lineAt(state.selection.main.head).number;
  const n = empty.includes(here) ? here : empty[0];
  if (!n) return false;
  const line = state.doc.line(n);
  const insert = line.text + text;
  view.dispatch({ changes: { from: line.from, to: line.to, insert }, selection: { anchor: line.from + insert.length } });
  view.focus();
  return true;
}
