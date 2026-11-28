import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS aplica su propia máscara redondeada, por eso el fondo ocupa todo el lienzo.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2563EB",
          color: "#FFFFFF",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        EL
      </div>
    ),
    { ...size },
  );
}
