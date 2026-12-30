import { ImageResponse } from "next/og";

export const alt = "Mehedi Hasan Sifat — SifatNycto Portfolio";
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
          backgroundColor: "#05070A",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(0, 240, 255, 0.16), transparent 45%), radial-gradient(circle at 20% 80%, rgba(124, 58, 237, 0.16), transparent 45%)",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "2px solid #1E293B",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#94A3B8",
            letterSpacing: "0.14em",
          }}
        >
          <span style={{ color: "#00F0FF" }}>SIFATNYCTO.OS</span>
          <span style={{ color: "#10B981" }}>SYS_STATUS: ONLINE // DHAKA, BD</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 22,
              color: "#00F0FF",
              letterSpacing: "0.2em",
            }}
          >
            COMMAND CENTER & DEVELOPER TERMINAL
          </div>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              color: "#F1F5F9",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Mehedi Hasan Sifat
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#94A3B8",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            Competitive Programmer • C++ & Python Developer • Cybersecurity & AI/ML Enthusiast
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1E293B",
            paddingTop: 24,
            fontSize: 20,
            color: "#94A3B8",
          }}
        >
          <span>github.com/SifatNycto</span>
          <span>CS50x • ICPC • NASA Space Apps 2026</span>
          <span style={{ color: "#00F0FF" }}>nycto_199</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
