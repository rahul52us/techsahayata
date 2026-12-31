import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "TechSahayata — AI-Native SaaS Platforms & Custom Websites";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const markPath = path.join(process.cwd(), "public", "assets", "techsahayata-mark.png");
  const markBuffer = await readFile(markPath);
  const markSrc = `data:image/png;base64,${markBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #090d16 0%, #0f172a 55%, #172554 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img
            src={markSrc}
            width={68}
            height={68}
            alt="TechSahayata logo"
            style={{
              borderRadius: "16px",
              background: "#ffffff",
              padding: "8px",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "34px", fontWeight: 800, letterSpacing: "-0.02em" }}>
              TechSahayata
            </span>
            <span style={{ fontSize: "18px", color: "#93c5fd" }}>
              techsahayata.com
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
            }}
          >
            AI-Native SaaS Platforms & Custom Websites
          </div>
          <div style={{ fontSize: "24px", lineHeight: 1.4, color: "#cbd5e1" }}>
            Unified AI platforms, Voice AI automation, and modern web systems for HRMS, School ERP,
            Travel CRM, Dental, Gym, Baethak Events & ToolSahayata.
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {["HRMS Portal", "School ERP", "Travel CRM", "ToolSahayata", "Voice AI"].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "18px",
                fontWeight: 600,
                padding: "8px 18px",
                borderRadius: "999px",
                background: "rgba(59, 130, 246, 0.18)",
                border: "1px solid rgba(96, 165, 250, 0.4)",
                color: "#dbeafe",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
