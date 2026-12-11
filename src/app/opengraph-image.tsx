import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const dots = "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px)";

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
          backgroundColor: "#050507",
          backgroundImage: `radial-gradient(ellipse 70% 55% at 50% 0%, rgba(59,130,246,0.12), transparent 70%), ${dots}`,
          backgroundSize: "100% 100%, 28px 28px",
          color: "#FAFAFA",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
            {profile.monogram}
            <span style={{ color: "#3B82F6" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
              backgroundColor: "rgba(255,255,255,0.03)",
              color: "#A1A1AA",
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
          <div style={{ marginTop: 22, fontSize: 46, fontWeight: 500, letterSpacing: "-0.03em", color: "#D4D4D8" }}>
            {profile.headline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {["DP-600", "DP-700"].map((exam) => (
            <div
              key={exam}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 12,
                border: "1px solid rgba(59,130,246,0.35)",
                backgroundColor: "rgba(59,130,246,0.1)",
                color: "#BFDBFE",
                fontSize: 24,
              }}
            >
              {exam}
            </div>
          ))}
          <div style={{ display: "flex", marginLeft: 8, color: "#71717A", fontSize: 24 }}>
            Double certifié Microsoft Fabric Associate
          </div>
        </div>
      </div>
    ),
    size,
  );
}
