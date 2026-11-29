import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Shared Open Graph renderer: a black card in the site's palette.
 * Fonts are read from src/assets/fonts at build time (Geist, OFL licensed).
 */

export const ogSize = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "src", "assets", "fonts");

// Read once at module scope so generated images are prerendered at build time.
const [geistBold, geistMedium] = await Promise.all([
  readFile(join(fontDir, "Geist-Bold.ttf")),
  readFile(join(fontDir, "Geist-Medium.ttf")),
]);

const fonts = [
  { name: "Geist", data: geistBold, weight: 700 as const, style: "normal" as const },
  { name: "Geist", data: geistMedium, weight: 500 as const, style: "normal" as const },
];

const BG = "#09090b";
const FG = "#f4f4f5";
const MUTED = "#8a8a93";

export function renderOg({
  kicker,
  title,
  subtitle,
  footer = "N Hashim Iqbal · Kerala, India",
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  footer?: string;
}) {
  const titleSize = title.length > 34 ? 76 : title.length > 20 ? 100 : 128;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: BG,
          color: FG,
          padding: "64px 72px",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: MUTED }}>{kicker}</div>

        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
          <div style={{ fontSize: titleSize, lineHeight: 1, letterSpacing: -4, fontWeight: 700 }}>{title}</div>
          {subtitle && (
            <div style={{ marginTop: 28, fontSize: 36, fontWeight: 500, color: MUTED, lineHeight: 1.25, letterSpacing: -0.5 }}>
              {subtitle}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
            fontSize: 24,
            fontWeight: 500,
            color: MUTED,
          }}
        >
          {footer}
        </div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
