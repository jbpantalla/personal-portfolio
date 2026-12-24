import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = `${profile.name}, ${profile.title} at ${profile.school}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card shown when the site is shared. Colors match the site's tokens in globals.css.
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
          padding: "72px 80px",
          position: "relative",
          backgroundColor: "#07100c",
          color: "#e8f0ea",
        }}
      >
        {/* Traces and pads in the margins, clear of the text. */}
        <svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" style={{ position: "absolute", top: 0, left: 0 }}>
          <g stroke="#cf9160" strokeWidth="2">
            <path d="M0 24H1110L1160 74V390" />
            <path d="M0 38H1104L1146 80V330" />
            <path d="M1200 440H1160L1120 480V592H640" />
            <path d="M0 606H560L574 592" />
          </g>
          <g fill="#07100c" stroke="#cf9160" strokeWidth="4">
            <circle cx="1160" cy="396" r="7" />
            <circle cx="1146" cy="336" r="7" />
            <circle cx="633" cy="592" r="7" />
            <circle cx="579" cy="587" r="7" />
          </g>
          <path d="M300 24H380M1146 180V230" stroke="#5fd394" strokeWidth="4" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#a2b3a8", letterSpacing: 4 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#5fd394" }} />
            {profile.title.toUpperCase()}
          </div>
          <div style={{ color: "#5fd394" }}>{profile.school}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 34, lineHeight: 1.35, color: "#a2b3a8", maxWidth: 900 }}>
            {profile.intro}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, fontSize: 24 }}>
          {profile.focus.map((f) => (
            <div
              key={f}
              style={{ display: "flex", padding: "8px 16px", backgroundColor: "#0c1712", border: "2px solid #1c2d24", borderRadius: 4, color: "#e8f0ea" }}
            >
              {f}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
