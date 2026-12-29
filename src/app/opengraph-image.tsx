import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, developer portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: "#070b16",
          color: "#eef3fc",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -120,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background: "radial-gradient(circle at 40% 40%, rgba(51,133,255,.55), rgba(56,189,248,.35) 45%, rgba(79,224,194,0) 70%)",
          }}
        />
        <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
        <div style={{ fontSize: 36, marginTop: 28, color: "#94a3c0", maxWidth: 900, lineHeight: 1.3 }}>
          {profile.identity}
        </div>
        <div
          style={{
            marginTop: 48,
            height: 6,
            width: 240,
            borderRadius: 6,
            background: "linear-gradient(90deg,#3385ff,#38bdf8 55%,#4fe0c2)",
          }}
        />
      </div>
    ),
    size,
  );
}
