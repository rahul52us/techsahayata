import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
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
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderRadius: "36px",
        }}
      >
        <img src={markSrc} width={132} height={132} alt="TechSahayata" />
      </div>
    ),
    { ...size }
  );
}
