
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = "Kruti Vijay — Freelance Full-Stack Developer";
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
          background: "#f6f2ea",
          color: "#161513",
          padding: "76px",
          fontFamily: "Georgia, serif",
          border: "18px solid #161513",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 21,
            letterSpacing: "3px",
          }}
        >
          <span>KV / PORTFOLIO</span>
          <span>INDEPENDENT DEVELOPER</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 82, fontWeight: 700 }}>
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 35,
              color: "#9a5b6f",
              marginTop: 18,
            }}
          >
            {siteConfig.role}
          </div>
          <div
            style={{
              fontSize: 23,
              color: "#6b665d",
              marginTop: 22,
            }}
          >
            Websites · Web Applications · Backend Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 19,
            color: "#6b665d",
          }}
        >
          <span>Thoughtful design. Practical engineering.</span>
          <span>KV ↗</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
