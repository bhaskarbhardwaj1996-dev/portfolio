import { ImageResponse } from "next/og";

export const alt =
  "Bhaskar Bhardwaj — WordPress & Web Platform Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#0B0C10",
          color: "#FFFFFF",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(235, 58, 20, 0.28), transparent 48%)",
        }}
      >
        {/* Top Row: Monogram + Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                backgroundColor: "#161820",
                border: "1px solid rgba(255,255,255,0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
                letterSpacing: "-0.04em",
              }}
            >
              <span style={{ color: "#FFFFFF" }}>B</span>
              <span style={{ color: "#EB3A14" }}>B</span>
            </div>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              Bhaskar Bhardwaj
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "999px",
              border: "1px solid rgba(235, 58, 20, 0.45)",
              backgroundColor: "rgba(235, 58, 20, 0.14)",
              padding: "10px 22px",
              fontSize: "16px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#FF8A70",
            }}
          >
            bhaskardev.com
          </div>
        </div>

        {/* Center: Main Positioning */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "66px",
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            WordPress &amp; Web Platform Engineer.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.72)",
              maxWidth: "880px",
            }}
          >
            Custom WordPress architecture, Shopify Liquid storefronts, REST APIs, and
            verified 99–100 Lighthouse performance builds.
          </div>
        </div>

        {/* Bottom Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "rgba(255,255,255,0.65)",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span style={{ color: "#10B981", fontWeight: 700 }}>
              99/100 Mobile · 100/100 Desktop Proof
            </span>
            <span>4+ Years Production Experience</span>
          </div>
          <span style={{ color: "#FFFFFF", fontWeight: 600 }}>
            US / EU Remote Ready
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}