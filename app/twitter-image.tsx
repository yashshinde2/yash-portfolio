import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Yash Sandeep Shinde, Computer Science Engineering student from Kolhapur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#000000",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 18,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.55)",
            fontFamily: "monospace",
          }}
        >
          PORTFOLIO // 2026
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              textTransform: "uppercase",
            }}
          >
            YASH SANDEEP SHINDE
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 400,
              fontStyle: "italic",
              color: "rgba(255, 255, 255, 0.82)",
            }}
          >
            Software Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: "24px",
            fontSize: 20,
            letterSpacing: "0.14em",
            color: "rgba(255, 255, 255, 0.65)",
            fontFamily: "monospace",
          }}
        >
          <span>yash-shinde.vercel.app</span>
          <span>KOLHAPUR, INDIA</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
