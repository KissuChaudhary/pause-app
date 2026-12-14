import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Pause for Windows. A back button for your work.";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

export default async function ShareImage() {
  const wall = (
    await readFile(path.join(process.cwd(), "public", "ribbons.png"))
  ).toString("base64");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        backgroundImage: "url(data:image/png;base64," + wall + ")",
        backgroundSize: "cover",
        color: "#181612",
        padding: "75px 90px 95px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "transparent",
          borderRadius: "42px",
          padding: "0 0",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 43,
            letterSpacing: -2,
            fontWeight: 700,
          }}
        >
          <div style={{ display: "flex", gap: 6, marginRight: 20 }}>
            {[0, 1].map((n) => (
              <span
                key={n}
                style={{
                  width: 14,
                  height: 38,
                  borderRadius: 6,
                  background: "#ff5917",
                }}
              />
            ))}
          </div>
          Pause
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 99,
            alignItems: "center",
            lineHeight: 1,
            letterSpacing: -3,
            fontWeight: 700,
          }}
        >
          <span>A back button</span>
          <span>for your work.</span>
        </div>
        <div style={{ display: "flex", fontSize: 27, color: "#243b36" }}>
          For Windows 11　·　Pause a project and pick up where you left off
        </div>
      </div>
    </div>,
    size,
  );
}
