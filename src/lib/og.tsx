import { ImageResponse } from "next/og";

// next/og renders outside the DOM, so CSS variables aren't available: these mirror globals.css tokens.
const C = { ink: "#0F0F10", muted: "#52525B", backdrop: "#E8E6F0", surface: "#FFFFFF", pink: "#F48FB6" };
export const PASTEL_HEX: Record<string, string> = {
  "pastel-blue": "#DCE8FB",
  "pastel-cream": "#FFF3D6",
  "pastel-pink": "#FCE1EC",
  "pastel-purple": "#E9DEFC",
  "pastel-mint": "#D9F4E6",
  "pastel-peach": "#FFE4D6",
  "pastel-cyan": "#D8F1F7",
};

export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage({ kicker, title, subtitle, pastel = "pastel-purple" }: { kicker: string; title: string; subtitle?: string; pastel?: string }) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: 48, background: C.backdrop }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: 64, borderRadius: 48, background: C.surface }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, color: C.ink }}>
            <div style={{ display: "flex", width: 56, height: 56, borderRadius: 18, background: PASTEL_HEX["pastel-purple"], alignItems: "center", justifyContent: "center", fontSize: 24 }}>{"</>"}</div>
            Coding Class
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", alignSelf: "flex-start", padding: "8px 24px", borderRadius: 999, background: PASTEL_HEX[pastel] ?? PASTEL_HEX["pastel-purple"], fontSize: 28, color: C.ink }}>{kicker}</div>
            <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: C.ink }}>{title}</div>
            {subtitle && <div style={{ fontSize: 30, color: C.muted }}>{subtitle}</div>}
          </div>
          <div style={{ display: "flex", alignSelf: "flex-end", padding: "12px 28px", borderRadius: 999, background: C.pink, fontSize: 26, fontWeight: 700, color: C.ink }}>Gratis, langsung praktik</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
