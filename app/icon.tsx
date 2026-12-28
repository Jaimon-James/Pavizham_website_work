import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#3D1758",
          borderRadius: "50%",
          color: "#F26B1D",
          fontSize: 20,
          fontWeight: 900,
        }}
      >
        P
      </div>
    ),
    { ...size },
  );
}
