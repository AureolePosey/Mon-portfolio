import { ImageResponse } from "next/og";

import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}, ${site.tagline.toLowerCase()}`;

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#002fa7",
        padding: "72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "72px",
            height: "72px",
            borderRadius: "16px",
            border: "1px solid rgba(243, 240, 232, 0.5)",
            backgroundColor: "rgba(243, 240, 232, 0.08)",
            color: "#f3f0e8",
            fontSize: "30px",
            fontWeight: 700,
          }}
        >
          {site.initials}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px 20px",
            borderRadius: "999px",
            border: "1px solid rgba(243, 240, 232, 0.4)",
            backgroundColor: "rgba(0, 0, 0, 0.12)",
            color: "#c9d1f2",
            fontSize: "20px",
          }}
        >
          Disponible dès maintenant
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            color: "#f3f0e8",
            fontSize: "68px",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {site.name}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: "24px",
            color: "#f3f0e8",
            fontSize: "40px",
            fontWeight: 600,
          }}
        >
          {site.role}
          <span style={{ color: "#c9d1f2", margin: "0 16px" }}>/</span>
          <span style={{ color: "#ff8f5e", fontSize: "30px" }}>
            Stage en alternance
          </span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: "56px",
            height: "3px",
            backgroundColor: "#f3f0e8",
            marginRight: "20px",
          }}
        />
        <div style={{ color: "#c9d1f2", fontSize: "24px" }}>
          {site.stackLine}
        </div>
      </div>
    </div>,
    size,
  );
}
