import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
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
          background: "#1a1a2e",
          borderRadius: 7,
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 38 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 4L6 34h4.5l3.2-7.5h12.6L29.5 34H34L19 4z"
            fill="none"
            stroke="#e8ecf0"
            strokeWidth="2.6"
            strokeLinejoin="bevel"
          />
          <line
            x1="12.5"
            y1="22"
            x2="25.5"
            y2="22"
            stroke="#e8ecf0"
            strokeWidth="2.1"
          />
        </svg>
      </div>
    ),
    {
      width: 32,
      height: 32,
    }
  );
}
