import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { academicResults, formatGrade, profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const palette = {
  ink: "#131617",
  night: "#24324A",
  cream: "#EFEAD8",
  sand: "#C4BC9E",
  gold: "#E6B34B",
  bronze: "#9E7B56",
  line: "rgba(196, 188, 158, 0.22)",
};

const fontDir = join(process.cwd(), "assets/og");
const [newsreader, newsreaderItalic, plexMono] = await Promise.all([
  readFile(join(fontDir, "newsreader-latin-400-normal.woff")),
  readFile(join(fontDir, "newsreader-latin-400-italic.woff")),
  readFile(join(fontDir, "ibm-plex-mono-latin-500-normal.woff")),
]);

const mono = {
  fontFamily: "Plex Mono",
  fontSize: 19,
  letterSpacing: "0.14em",
  textTransform: "uppercase" as const,
};

/** Small solid diamond (no glyph needed). */
function Diamond({ size: s = 12, color = palette.gold }: { size?: number; color?: string }) {
  return <div style={{ width: s, height: s, backgroundColor: color, transform: "rotate(45deg)" }} />;
}

/** "+" registration mark centred on a frame corner. */
function Cross({ top, left }: { top: number; left: number }) {
  return (
    <div style={{ position: "absolute", top: top - 8, left: left - 8, width: 17, height: 17, display: "flex" }}>
      <div style={{ position: "absolute", left: 8, top: 0, width: 1, height: 17, backgroundColor: palette.sand }} />
      <div style={{ position: "absolute", top: 8, left: 0, height: 1, width: 17, backgroundColor: palette.sand }} />
    </div>
  );
}

export default function OpengraphImage() {
  const frame = { top: 40, left: 40, width: 1120, height: 550 };
  const chips = [
    `1CP · ${formatGrade(academicResults.year1.average)}/20`,
    "DP-600 · DP-700",
    "Origo · AWS Student Builder Group",
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: palette.ink,
          backgroundImage: `linear-gradient(to bottom, ${palette.night} 0%, rgba(36, 50, 74, 0.35) 45%, ${palette.ink} 100%)`,
          color: palette.cream,
        }}
      >
        {/* Double hairline frame */}
        <div
          style={{
            position: "absolute",
            ...frame,
            border: `1px solid ${palette.line}`,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: frame.top + 7,
            left: frame.left + 7,
            width: frame.width - 14,
            height: frame.height - 14,
            border: "1px solid rgba(196, 188, 158, 0.12)",
            display: "flex",
          }}
        />
        <Cross top={frame.top} left={frame.left} />
        <Cross top={frame.top} left={frame.left + frame.width} />
        <Cross top={frame.top + frame.height} left={frame.left} />
        <Cross top={frame.top + frame.height} left={frame.left + frame.width} />

        <div
          style={{
            position: "absolute",
            top: 96,
            left: 104,
            right: 104,
            bottom: 92,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ ...mono, display: "flex", alignItems: "center", gap: 16, color: palette.sand }}>
              <Diamond />
              {`${profile.school} · 2CP · ${profile.country}`}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 56,
                height: 56,
                border: `1px solid ${palette.gold}`,
                fontFamily: "Newsreader",
                fontSize: 26,
                color: palette.cream,
              }}
            >
              {profile.monogram}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Newsreader", fontSize: 108, lineHeight: 1, letterSpacing: "-0.02em" }}>
              {profile.name}
            </div>
            <div style={{ marginTop: 26, width: 140, height: 1, backgroundColor: palette.gold, display: "flex" }} />
            <div
              style={{
                marginTop: 24,
                fontFamily: "Newsreader",
                fontStyle: "italic",
                fontSize: 44,
                color: palette.sand,
              }}
            >
              {profile.headline}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {chips.map((chip, i) => (
              <div
                key={chip}
                style={{
                  ...mono,
                  fontSize: 17,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 18px",
                  border: `1px solid ${palette.line}`,
                  backgroundColor: "rgba(43, 46, 54, 0.55)",
                  color: palette.cream,
                }}
              >
                <div style={{ display: "flex", color: palette.bronze }}>{`0${i + 1}`}</div>
                <div style={{ display: "flex" }}>{chip}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: newsreader, style: "normal", weight: 400 },
        { name: "Newsreader", data: newsreaderItalic, style: "italic", weight: 400 },
        { name: "Plex Mono", data: plexMono, style: "normal", weight: 500 },
      ],
    },
  );
}
