import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFFFFF" }}>
        {/* Panel izquierdo: monograma */}
        <div
          style={{
            width: 420,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#1F2937",
          }}
        >
          <div
            style={{
              width: 220,
              height: 220,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "4px solid rgba(255,255,255,0.18)",
              borderRadius: 32,
              color: "#FFFFFF",
              fontSize: 120,
              fontWeight: 700,
              letterSpacing: -6,
            }}
          >
            EL
          </div>
        </div>

        {/* Lado derecho: texto */}
        <div
          style={{
            flex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 80px",
          }}
        >
          <div style={{ width: 96, height: 10, background: "#2563EB", borderRadius: 5, marginBottom: 40 }} />
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              color: "#111827",
              lineHeight: 1.1,
              letterSpacing: -1.5,
            }}
          >
            {siteConfig.name}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 36, fontWeight: 600, color: "#2563EB", lineHeight: 1.25 }}>
            {siteConfig.title}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 30, color: "#4B5563" }}>
            {siteConfig.tagline}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
