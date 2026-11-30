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
          backgroundColor: "#0a0d10",
          backgroundImage:
            "linear-gradient(to right, rgba(231,235,238,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(231,235,238,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#e7ebee",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#9aa5af", letterSpacing: 4 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#5fd394" }} />
            {profile.title.toUpperCase()}
          </div>
          <div style={{ color: "#5fd394" }}>{profile.school}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 34, lineHeight: 1.35, color: "#9aa5af", maxWidth: 900 }}>
            {profile.intro}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, fontSize: 24 }}>
          {profile.focus.map((f) => (
            <div
              key={f}
              style={{ display: "flex", padding: "8px 16px", border: "1px solid #2b353e", borderRadius: 6, color: "#e7ebee" }}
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
