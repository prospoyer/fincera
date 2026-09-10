import { ImageResponse } from "next/og";
import { seoConfig } from "@/lib/seo/constants";

/* One alt text for the image everywhere it is referenced, not three. */
export const alt = seoConfig.defaultOgImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f7f8fb",
          color: "#1b3a56",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 28,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#1b3a56",
            }}
          >
            Fincera Accounting
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 900,
            }}
          >
            Financial clarity for growth-minded businesses
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#5a6b7a" }}>
          Bookkeeping · AP/AR · Payroll · Fractional CFO · US-Wide
        </div>
      </div>
    ),
    { ...size }
  );
}
