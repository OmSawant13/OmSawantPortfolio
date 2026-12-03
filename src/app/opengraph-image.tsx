import { ImageResponse } from "next/og";
import { site } from "@/content";

export const dynamic = "force-static";
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f5f1",
          color: "#141413",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#6e6c66", letterSpacing: 2 }}>
          {`${site.name.toUpperCase()} · ${site.role.toUpperCase()}`}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 88, fontWeight: 600, lineHeight: 1.02, letterSpacing: -3, maxWidth: 980 }}>
          I build software that listens, sees and moves
          <span style={{ color: "#ff5b1f" }}>.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#6e6c66" }}>
          <span>AI agents · Voice · Vision · Robotics · Full-stack</span>
          <span>{site.location}</span>
        </div>
      </div>
    ),
    size
  );
}
