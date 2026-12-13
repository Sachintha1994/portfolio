import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Thilina Weerasinghe | Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.28), transparent 45%), radial-gradient(circle at 85% 80%, rgba(34, 211, 238, 0.22), transparent 45%)",
          padding: "64px 72px",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(129, 140, 248, 0.35)",
              backgroundColor: "rgba(99, 102, 241, 0.14)",
              fontSize: "20px",
              color: "#c7d2fe",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            Software Engineer · Cloud & Full-Stack
          </div>
        </div>

        {/* Main Title & Subtitle */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              background: "linear-gradient(90deg, #818cf8, #c084fc, #22d3ee)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Thilina Weerasinghe
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#a1a1aa",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Building scalable Java, Spring Boot & .NET microservices, cloud fintech platforms, and open-source tools like PerfMon.
          </div>
        </div>

        {/* Bottom Tech Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Java", "Spring Boot", "AWS", "Docker & K8s", "React / Angular", "PerfMon"].map(
              (tech) => (
                <div
                  key={tech}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "9999px",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    backgroundColor: "rgba(255, 255, 255, 0.06)",
                    fontSize: "18px",
                    color: "#e4e4e7",
                  }}
                >
                  {tech}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
