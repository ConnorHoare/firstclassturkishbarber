import { ImageResponse } from "next/og";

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
          alignItems: "center",
          justifyContent: "center",
          background: "#17130f",
          backgroundImage:
            "radial-gradient(circle at 75% 35%, rgba(200,162,77,0.28) 0%, transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: "50%",
            border: "2px solid #c8a24d",
            color: "#d8b45f",
            fontSize: 34,
            marginBottom: 28,
          }}
        >
          FC
        </div>
        <div
          style={{
            display: "flex",
            color: "#f4ece0",
            fontSize: 84,
            letterSpacing: 2,
            lineHeight: 1,
          }}
        >
          FIRST CLASS
        </div>
        <div
          style={{
            display: "flex",
            color: "#d8b45f",
            fontSize: 84,
            letterSpacing: 2,
            lineHeight: 1,
            marginTop: 6,
          }}
        >
          TURKISH BARBER
        </div>
        <div
          style={{
            display: "flex",
            color: "#c9bba6",
            fontSize: 30,
            marginTop: 30,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          61 High St, Cosham, Portsmouth
        </div>
      </div>
    ),
    { ...size }
  );
}
