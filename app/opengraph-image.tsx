import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Manav Parmar — Software Developer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #020617 0%, #0f172a 60%, #082f49 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            MP
          </div>
          <span style={{ fontSize: 24, color: "#94a3b8", fontWeight: 500 }}>
            manavparmar-portfolio.vercel.app
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#ffffff",
            }}
          >
            Manav Parmar
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: "#22d3ee",
            }}
          >
            Software Developer · Backend, Full-Stack & AI Engineer
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#cbd5e1",
              maxWidth: 960,
              lineHeight: 1.4,
            }}
          >
            4+ years building scalable systems with Python, Django, FastAPI, React,
            Node.js, and AI/RAG pipelines in Ahmedabad, India.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Python & Django", "FastAPI", "React & Next.js", "AI / RAG / LangChain", "AWS & Docker"].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  padding: "10px 18px",
                  borderRadius: 999,
                  background: "rgba(6, 182, 212, 0.12)",
                  border: "1px solid rgba(6, 182, 212, 0.35)",
                  color: "#67e8f9",
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                {tag}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
