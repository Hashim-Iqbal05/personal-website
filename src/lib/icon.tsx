import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Monogram favicon: "NH" in Geist Bold, near-black on lime. */
// Read once at module scope so icons are prerendered at build time.
const font = await readFile(join(process.cwd(), "src", "assets", "fonts", "Geist-Bold.ttf"));

export function renderIcon(px: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#d4f75c",
          color: "#09090b",
          borderRadius: px * 0.24,
          fontFamily: "Geist",
          fontWeight: 700,
          fontSize: px * 0.46,
          letterSpacing: -px * 0.03,
          lineHeight: 1,
        }}
      >
        NH
      </div>
    ),
    { width: px, height: px, fonts: [{ name: "Geist", data: font, weight: 700, style: "normal" }] },
  );
}
