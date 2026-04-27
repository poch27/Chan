import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Hannah & Morgan — Whisk & Fry"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0052CC",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, marginBottom: 8 }}>
          Hannah & Morgan
        </div>
        <div style={{ fontSize: 36, fontWeight: 400, opacity: 0.85, marginBottom: 24 }}>
          Whisk & Fry
        </div>
        <div style={{ fontSize: 24, fontWeight: 400, opacity: 0.7 }}>
          Playful comfort food and drinks, made beautifully.
        </div>
      </div>
    ),
    { ...size }
  )
}
