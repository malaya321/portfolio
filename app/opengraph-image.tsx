import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const [first, ...rest] = profile.name.split(" ");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#04050a",
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(139,123,255,0.45) 0%, rgba(139,123,255,0) 45%), radial-gradient(circle at 0% 100%, rgba(110,243,255,0.3) 0%, rgba(110,243,255,0) 45%)",
          color: "#e8ecf5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 4, color: "#8a93a8" }}>
          <div style={{ display: "flex", width: 12, height: 12, borderRadius: 999, background: "#b6ff5c" }} />
          <div style={{ display: "flex" }}>AVAILABLE FOR NEW OPPORTUNITIES</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 132,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -4,
              backgroundImage: "linear-gradient(100deg, #6ef3ff, #8b7bff 38%, #ff7ad9 68%, #ffd36e)",
              backgroundClip: "text",
              color: "transparent",
              display: "flex",
            }}
          >
            {first.toUpperCase()}
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 500, color: "#c9d1e3", marginTop: 12 }}>{rest.join(" ")}</div>
          <div style={{ display: "flex", fontSize: 30, color: "#6ef3ff", marginTop: 28 }}>{`> ${profile.roles.slice(0, 2).join("  ·  ")}`}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8a93a8", letterSpacing: 2 }}>
          <div style={{ display: "flex" }}>{profile.location.toUpperCase()}</div>
          <div style={{ display: "flex" }}>{profile.experience.toUpperCase()}</div>
        </div>
      </div>
    ),
    size,
  );
}
