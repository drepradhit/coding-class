import { ImageResponse } from "next/og";

// next/og renders outside the DOM, so CSS variables aren't available: these mirror globals.css tokens.
const C = { ink: "#1D2440", muted: "#4B5470", backdrop: "#74BFB0", surface: "#FFFFFF", coral: "#EE6A4F" };
const TONE_HEX: Record<string, string> = { teal: "#E6F4F1", coral: "#FDECE7", sun: "#FEF5DD", sky: "#E7EEFA" };

export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage({ kicker, title, subtitle, tone = "teal" }: { kicker: string; title: string; subtitle?: string; tone?: string }) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: 48, background: C.backdrop }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: 64, borderRadius: 32, background: C.surface }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, color: C.ink }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 12, background: "#2A7D6D", color: "#FFFFFF", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{"</>"}</div>
            Coding Class
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", alignSelf: "flex-start", padding: "8px 24px", borderRadius: 999, background: TONE_HEX[tone] ?? TONE_HEX.teal, fontSize: 28, color: C.ink }}>{kicker}</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: C.ink }}>{title}</div>
            {subtitle && <div style={{ fontSize: 30, color: C.muted }}>{subtitle}</div>}
          </div>
          <div style={{ display: "flex", alignSelf: "flex-end", padding: "12px 28px", borderRadius: 999, background: C.coral, fontSize: 26, fontWeight: 700, color: C.ink }}>Gratis, langsung praktik</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
