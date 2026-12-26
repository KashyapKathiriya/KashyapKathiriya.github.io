import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}. ${site.headline}`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e0f12", color: "#f1f2f4", padding: 80 }}>
        <div style={{ fontSize: 34, color: "#8fb4ff" }}>{site.name}</div>
        <div style={{ fontSize: 68, lineHeight: 1.15, maxWidth: 960 }}>{site.headline}</div>
        <div style={{ height: 8, width: 160, background: "#8fb4ff" }} />
      </div>
    ),
    size,
  );
}
