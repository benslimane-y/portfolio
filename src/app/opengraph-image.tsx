import { ImageResponse } from "next/og";
import { academicResults, formatGrade, profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chip = (border: string, bg: string, color: string) => ({
  display: "flex",
  alignItems: "center",
  padding: "10px 18px",
  borderRadius: 12,
  border: `1px solid ${border}`,
  backgroundColor: bg,
  color,
  fontSize: 23,
});

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#FAFAFC",
          backgroundImage:
            "radial-gradient(ellipse 45% 55% at 12% 0%, rgba(56,189,248,0.28), transparent 70%), radial-gradient(ellipse 45% 60% at 92% 8%, rgba(129,140,248,0.3), transparent 70%), radial-gradient(ellipse 40% 45% at 55% 100%, rgba(52,211,153,0.16), transparent 70%)",
          color: "#0F172A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
            {profile.monogram}
            <span style={{ color: "#0284C7" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid #E2E8F0",
              backgroundColor: "#FFFFFF",
              color: "#475569",
              fontSize: 22,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#10B981" }} />
            {profile.badge}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 22, fontSize: 46, fontWeight: 600, letterSpacing: "-0.03em", color: "#4F46E5" }}>
            {profile.headline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={chip("#C7D2FE", "#EEF2FF", "#4338CA")}>
            {`1CP · ${formatGrade(academicResults.year1.average)}/20`}
          </div>
          <div style={chip("#BAE6FD", "#F0F9FF", "#0369A1")}>DP-600 · DP-700</div>
          <div style={chip("#FED7AA", "#FFF7ED", "#C2410C")}>Origo · AWS Student Builder Group</div>
        </div>
      </div>
    ),
    size,
  );
}
