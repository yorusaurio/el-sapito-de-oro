import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 35% 30%, #b62347 0%, #910f2d 45%, #500115 100%)",
        }}
      >
        <svg width="120" height="75" viewBox="0 0 64 40" fill="none" stroke="#fff9f5" strokeWidth="2" strokeLinejoin="round">
          <path d="M4 30 L4 27 C4 24.5 6 22.8 9 22.2 C11.5 14 18.5 8.5 28 8.5 C37 8.5 43 12.5 46.5 19 C52.5 19.6 57.5 21.6 59.5 25 L60 30 L55.5 30 A7.5 7.5 0 0 0 40.5 30 L23.5 30 A7.5 7.5 0 0 0 8.5 30 Z" />
          <circle cx="16" cy="30" r="5" />
          <circle cx="48" cy="30" r="5" />
        </svg>
      </div>
    ),
    size,
  );
}
