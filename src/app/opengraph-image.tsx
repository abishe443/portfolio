import { strokes } from "@/lib/monogram";
import { ImageResponse } from "next/og";

export const alt =
  "Abishek Khanal — BIT Student | Aspiring Cloud & Full-Stack Developer";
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
          padding: "72px 80px",
          backgroundColor: "#0B0F14",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(34, 211, 238, 0.22), transparent 44%), radial-gradient(circle at 18% 85%, rgba(167, 139, 250, 0.18), transparent 46%)",
          color: "#E6EDF3",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                border: "2px solid rgba(34, 211, 238, 0.45)",
                backgroundColor: "#0F172A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 700,
                color: "#22D3EE",
                letterSpacing: "-0.04em",
              }}
            >
              <svg width="58" height="35" viewBox="0 0 168 100">
                {strokes.map(({ outline }, index) => (
                  <path key={index} d={outline} fill={index ? "#22D3EE" : "#E6EDF3"} />
                ))}
              </svg>
            </div>
            <div
              style={{
                fontSize: 22,
                color: "#94A3B8",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Personal Portfolio
            </div>
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#22D3EE",
              border: "1px solid rgba(34, 211, 238, 0.35)",
              backgroundColor: "rgba(34, 211, 238, 0.1)",
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            &gt;_ BIT Student
          </div>
        </div>

        {/* Main title block */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              lineHeight: 1.02,
              display: "flex",
              gap: 20,
            }}
          >
            <span style={{ color: "#F1F5F9" }}>Abishek</span>
            <span style={{ color: "#22D3EE" }}>Khanal</span>
          </div>
          <div
            style={{
              fontSize: 31,
              fontWeight: 500,
              color: "#CBD5E1",
              letterSpacing: "-0.015em",
            }}
          >
            BIT Student | Aspiring Cloud &amp; Full-Stack Developer
          </div>
        </div>

        {/* Bottom accent bar + focus technologies */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: 26,
            fontSize: 22,
            color: "#94A3B8",
          }}
        >
          <div style={{ display: "flex", gap: 22, color: "#E2E8F0" }}>
            <span>Cloud Computing</span>
            <span style={{ color: "#22D3EE" }}>·</span>
            <span>MERN Stack</span>
            <span style={{ color: "#22D3EE" }}>·</span>
            <span>Video Editing</span>
          </div>
          <div style={{ color: "#94A3B8", fontSize: 20 }}>
            portfolio-seven-phi-41.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
