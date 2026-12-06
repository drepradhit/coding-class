import { ImageResponse } from "next/og";

// next/og renders outside the DOM, so CSS variables aren't available: these mirror globals.css tokens.
const C = { text: "#1F2040", muted: "#45475F", backdrop: "#CFE8FF", surface: "#FFFBF0", border: "#1F2040", green: "#5FBF4F", onGreen: "#1F2040" };
const TONE_HEX: Record<string, string> = { teal: "#23702A", coral: "#B8322A", sun: "#7A4F00", sky: "#1F5FC4" };

export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage({ kicker, title, subtitle, tone = "teal" }: { kicker: string; title: string; subtitle?: string; tone?: string }) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: 48, background: C.backdrop }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: 64, borderRadius: 0, border: `6px solid ${C.border}`, background: C.surface }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, color: C.text }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 0, background: C.green, color: C.onGreen, alignItems: "center", justifyContent: "center", fontSize: 24 }}>{">_"}</div>
            Coding Class
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", fontSize: 28, color: TONE_HEX[tone] ?? TONE_HEX.teal }}>{`▶ ${kicker}`}</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: C.text }}>{title}</div>
            {subtitle && <div style={{ fontSize: 30, color: C.muted }}>{subtitle}</div>}
          </div>
          <div style={{ display: "flex", alignSelf: "flex-end", padding: "12px 28px", borderRadius: 0, background: C.green, fontSize: 26, fontWeight: 700, color: C.onGreen }}>Gratis, langsung praktik</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
